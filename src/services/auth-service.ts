import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  User,
} from "firebase/auth";
import { AppUser } from "@/models/user";
import { deleteAllCustomCharacters } from "@/services/custom-characters-service";
import { deleteAllFavorites } from "@/services/favorite-service";
import { auth } from "@/services/firebase";
import {
  deleteProfile,
  getProfile,
  saveProfile,
} from "@/services/profile-service";

function toAppUser(user: User): AppUser {
  return { uid: user.uid, email: user.email ?? "" };
}
export function subscribeToAuth(onChange: (user: AppUser | null) => void) {
  return onAuthStateChanged(auth, (user) =>
    onChange(user ? toAppUser(user) : null),
  );
}
export async function signUp(email: string, password: string, pseudo: string) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await saveProfile({ uid: user.uid, email: user.email ?? email, pseudo });
}
export async function signIn(email: string, password: string) {
  await signInWithEmailAndPassword(auth, email, password);
}
export async function signOut() {
  await firebaseSignOut(auth);
}
export async function deleteAccount(password: string) {
  const user = auth.currentUser;
  if (!user?.email) throw new Error("Aucun utilisateur connecté.");

  await reauthenticateWithCredential(
    user,
    EmailAuthProvider.credential(user.email, password),
  );

  await deleteAllFavorites(user.uid);
  await deleteAllCustomCharacters(user.uid);

  const backup = await getProfile(user.uid);
  await deleteProfile(user.uid);
  try {
    await deleteUser(user);
  } catch (error) {
    if (backup) await saveProfile(backup);
    throw error;
  }
}

export function authErrorMessage(error: unknown): string {
  const code = error instanceof FirebaseError ? error.code : "";
  switch (code) {
    case "auth/invalid-email":
      return "Adresse e-mail invalide.";
    case "auth/invalid-credential":
      return "E-mail ou mot de passe incorrect.";
    case "auth/email-already-in-use":
      return "Un compte existe déjà avec cette adresse.";
    case "auth/weak-password":
      return "Mot de passe trop court : 6 caractères au moins.";
    case "auth/requires-recent-login":
      return "Par sécurité, reconnectez-vous puis réessayez la suppression.";
    case "permission-denied":
      return "Accès refusé par Firestore. Vérifiez les règles de sécurité.";
    case "unavailable":
      return "Pas de connexion au serveur. Réessayez plus tard.";
    default:
      return "Une erreur est survenue. Réessayez.";
  }
}
