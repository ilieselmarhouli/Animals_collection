import { NotFoundMessage } from "@/components/not-found-message";

export default function NotFoundScreen() {
  return (
    <NotFoundMessage
      title="Page introuvable"
      message="Cette adresse n’existe pas dans l’application."
    />
  );
}
