import {
  deleteDoc,
  updateDoc,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import {
  toCharacterFields,
  validateCharacter,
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
  const error = validateCharacter(name, imageUrl, details);
  if (error) throw new Error(error);
  return {
    name: name.trim(),
    images: [imageUrl.trim()],
    ...toCharacterFields(details),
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

export async function deleteAllCustomCharacters(uid: string) {
  const snapshot = await getDocs(
    query(characters, where("createdBy", "==", uid)),
  );
  await Promise.all(snapshot.docs.map((character) => deleteDoc(character.ref)));
}
