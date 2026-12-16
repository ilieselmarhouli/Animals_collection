export type LoginUser = {
  email: string;
  password: string;
};

export type RegisterUser = {
  displayName: string;
  email: string;
  password: string;
};

const MIN_PASSWORD_LENGTH = 6;

export function isValidEmail(email: string): boolean {
  const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return regex.test(email);
}

export function isValidPassword(password: string): boolean {
  return password.length >= MIN_PASSWORD_LENGTH;
}

export function validatePassword(password: string): string | null {
  if (!isValidPassword(password))
    return `Le mot de passe doit contenir au moins ${MIN_PASSWORD_LENGTH} caractères.`;
  return null;
}

export function validateCredentials(
  email: string,
  password: string,
): string | null {
  if (!isValidEmail(email)) return "Adresse email invalide.";
  return validatePassword(password);
}
