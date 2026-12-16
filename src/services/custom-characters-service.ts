import {
  deleteDoc,
  updateDoc,
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import {
  CHARACTER_FIELD_LIMITS,
  toCharacterFields,
  type CharacterDetail,
  type CharacterFields,
} from "@/models/character";
import { auth, db } from "@/services/firebase";

const characters = collection(db, "characters");

export function subscribeToCustomCharacters(
  uid: string,
  onChange: (characters: CharacterDetail[]) => void,
  onError: () => void,
) {
  return onSnapshot(
    query(characters, where("createdBy", "==", uid)),
    (snapshot) => {
      onChange(
        [...snapshot.docs]
          .sort(
            (first, second) =>
              (second.data().createdAt ?? 0) - (first.data().createdAt ?? 0),
          )
          .map((document) => ({
            id: `custom-${document.id}`,
            createdBy: document.data().createdBy,
            name: document.data().name,
            images: document.data().images,
            ...toCharacterFields(document.data()),
          })),
      );
    },
    onError,
  );
}

function characterData(
  name: string,
  imageUrl: string,
  details: Partial<CharacterFields>,
) {
  const trimmedName = name.trim();
  const trimmedUrl = imageUrl.trim();
  if (!trimmedName || trimmedName.length > 100)
    throw new Error("Nom invalide.");
  if (!/^https:\/\/\S+$/.test(trimmedUrl) || trimmedUrl.length > 2000)
    throw new Error("URL HTTPS invalide.");
  const fields = toCharacterFields(details);
  if (!["", "Male", "Female"].includes(fields.sex))
    throw new Error("Sexe invalide.");
  for (const key of Object.keys(
    CHARACTER_FIELD_LIMITS,
  ) as (keyof CharacterFields)[]) {
    if (fields[key].length > CHARACTER_FIELD_LIMITS[key]) {
      throw new Error(`Le champ ${key} est trop long.`);
    }
  }
  return {
    name: trimmedName,
    images: [trimmedUrl],
    ...fields,
  };
}

export async function createCharacter(
  uid: string,
  name: string,
  imageUrl: string,
  fields: Partial<CharacterFields> = {},
) {
  await addDoc(characters, {
    ...characterData(name, imageUrl, fields),
    createdBy: uid,
    createdAt: Date.now(),
  });
}

export async function findCustomCharacter(
  id: string,
): Promise<CharacterDetail | undefined> {
  const uid = auth.currentUser?.uid;
  if (!uid || !id.startsWith("custom-")) return undefined;
  const documentId = id.slice("custom-".length);
  if (!documentId || documentId.includes("/")) return undefined;
  let snapshot;
  try {
    snapshot = await getDoc(doc(characters, documentId));
  } catch (error) {
    if (error instanceof FirebaseError && error.code === "permission-denied")
      return undefined;
    throw error;
  }
  if (!snapshot.exists()) return undefined;
  const data = snapshot.data();
  if (data.createdBy !== uid || auth.currentUser?.uid !== uid) return undefined;
  return {
    id,
    createdBy: data.createdBy,
    name: data.name,
    images: data.images,
    ...toCharacterFields(data),
  };
}

export async function fetchCustomCharacter(
  id: string,
): Promise<CharacterDetail> {
  const character = await findCustomCharacter(id);
  if (!character) throw new Error("Personnage introuvable.");
  return character;
}
export async function updateCustomCharacter(
  id: string,
  name: string,
  imageUrl: string,
  fields: Partial<CharacterFields> = {},
) {
  await updateDoc(
    doc(characters, id.slice(7)),
    characterData(name, imageUrl, fields),
  );
}
export async function deleteCustomCharacter(id: string) {
  await deleteDoc(doc(characters, id.slice(7)));
}
