import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { createCharacter } from "@/services/custom-characters-service";

export function useCreateCharacter() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const submit = async () => {
    if (!user || saving) return;
    if (!name.trim() || name.trim().length > 100 || !/^https:\/\/\S+$/.test(imageUrl.trim())) {
      setMessage("Renseignez un nom et une URL d’image HTTPS valide.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      await createCharacter(user.uid, name, imageUrl);
      setName("");
      setImageUrl("");
      setMessage("Personnage créé et partagé.");
    } catch {
      setMessage("Impossible de créer le personnage. Réessayez.");
    } finally { setSaving(false); }
  };
  return { name, setName, imageUrl, setImageUrl, saving, message, submit };
}