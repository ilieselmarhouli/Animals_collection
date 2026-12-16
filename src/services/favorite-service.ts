import {
  collection,
  deleteDoc,
  doc,
  DocumentData,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { isValidFavoriteNote, type Favorite } from "@/models/favorite";
import { db } from "@/services/firebase";

function favoritesOf(uid: string) {
  return collection(db, "users", uid, "favorites");
}

function toFavorite(id: string, data: DocumentData): Favorite {
  return {
    characterId: id,
    note: data.note ?? "",
    createdAt: data.createdAt ?? 0,
  };
}

export function subscribeToFavorites(
  uid: string,
  onChange: (favorites: Favorite[]) => void,
  onError: () => void,
) {
  const favoritesQuery = query(favoritesOf(uid), orderBy("createdAt", "desc"));
  return onSnapshot(
    favoritesQuery,
    (snapshot) =>
      onChange(snapshot.docs.map((d) => toFavorite(d.id, d.data()))),
    onError,
  );
}

export async function addFavorite(uid: string, characterId: string) {
  await setDoc(doc(favoritesOf(uid), characterId), {
    note: "",
    createdAt: Date.now(),
  });
}

export async function updateFavoriteNote(
  uid: string,
  characterId: string,
  note: string,
) {
  if (!isValidFavoriteNote(note)) throw new Error("Note trop longue.");
  await updateDoc(doc(favoritesOf(uid), characterId), { note });
}

export async function removeFavorite(uid: string, characterId: string) {
  await deleteDoc(doc(favoritesOf(uid), characterId));
}

export async function deleteAllFavorites(uid: string) {
  const snapshot = await getDocs(favoritesOf(uid));
  await Promise.all(snapshot.docs.map((favorite) => deleteDoc(favorite.ref)));
}
