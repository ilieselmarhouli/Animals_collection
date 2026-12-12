import {
  deleteDoc,
  doc,
  DocumentData,
  getDoc,
  onSnapshot,
  setDoc,
} from "firebase/firestore";

import { UserProfile } from "@/models/user";
import { db } from "@/services/firebase";

function profileRef(uid: string) {
  return doc(db, "users", uid);
}

function toProfile(uid: string, data: DocumentData): UserProfile {
  return {
    uid,
    email: data.email ?? "",
    pseudo: data.pseudo ?? "",
  };
}

export async function getProfile(uid: string): Promise<UserProfile | null> {
  const snapshot = await getDoc(profileRef(uid));
  return snapshot.exists() ? toProfile(uid, snapshot.data()) : null;
}

export function subscribeToProfile(
  uid: string,
  onChange: (profile: UserProfile | null) => void,
  onError: () => void,
) {
  return onSnapshot(
    profileRef(uid),
    (snapshot) =>
      onChange(snapshot.exists() ? toProfile(uid, snapshot.data()) : null),
    onError,
  );
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  await setDoc(profileRef(profile.uid), {
    uid: profile.uid,
    email: profile.email,
    pseudo: profile.pseudo.trim(),
  });
}

export async function deleteProfile(uid: string): Promise<void> {
  await deleteDoc(profileRef(uid));
}
