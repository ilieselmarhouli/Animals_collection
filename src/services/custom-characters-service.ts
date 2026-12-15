import { deleteDoc, updateDoc, addDoc, collection, doc, getDoc, onSnapshot, orderBy, query } from "firebase/firestore";
import type { Character } from "@/models/character";
import { db } from "@/services/firebase";

const characters = collection(db, "characters");

export function subscribeToCustomCharacters(onChange: (characters: Character[]) => void, onError: () => void) {
  return onSnapshot(query(characters, orderBy("createdAt", "desc")), (snapshot) => {
    onChange(snapshot.docs.map((document) => ({
      id: `custom-${document.id}`,
      createdBy: document.data().createdBy,
      name: document.data().name,
      images: document.data().images,
    })));
  }, onError);
}

export async function createCharacter(uid: string, name: string, imageUrl: string) {
  const trimmedName = name.trim();
  const trimmedUrl = imageUrl.trim();
  if (!trimmedName || trimmedName.length > 100) throw new Error("Nom invalide.");
  if (!/^https:\/\/\S+$/.test(trimmedUrl) || trimmedUrl.length > 2000) throw new Error("URL HTTPS invalide.");
  await addDoc(characters, {
    name: trimmedName,
    images: [trimmedUrl],
    createdBy: uid,
    createdAt: Date.now(),
  });
}

export async function findCustomCharacter(id: string): Promise<Character | undefined> {
  const snapshot = await getDoc(doc(characters, id.slice("custom-".length)));
  if (!snapshot.exists()) return undefined;
  const data = snapshot.data();
  return { id, name: data.name, images: data.images };
}

export async function fetchCustomCharacter(id: string): Promise<Character> {
  const character = await findCustomCharacter(id);
  if (!character) throw new Error("Personnage introuvable.");
  return character;
}
export async function updateCustomCharacter(id: string, name: string, imageUrl: string) {
  if (!name.trim() || name.trim().length > 100 || !/^https:\/\/\S+$/.test(imageUrl.trim()) || imageUrl.trim().length > 2000) throw new Error("Nom ou URL invalide.");
  await updateDoc(doc(characters, id.slice(7)), { name: name.trim(), images: [imageUrl.trim()] });
}
export async function deleteCustomCharacter(id: string) {
  await deleteDoc(doc(characters, id.slice(7)));
}