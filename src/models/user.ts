export type AppUser = {
  uid: string;
  email: string;
};

export type UserProfile = {
  uid: string;
  email: string;
  pseudo: string;
};

export function validatePseudo(pseudo: string): string | null {
  if (pseudo.trim() === "") return "Le pseudo est obligatoire.";
  return null;
}

export function defaultProfile(user: AppUser): UserProfile {
  return { uid: user.uid, email: user.email, pseudo: user.email.split("@")[0] };
}
