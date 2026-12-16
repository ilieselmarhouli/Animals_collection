import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { toCharacterFields } from "@/models/character";
import { createCharacter } from "@/services/custom-characters-service";

export function useCreateCharacter() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [fields, setFields] = useState(toCharacterFields);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const submit = async () => {
    if (!user || saving) return;
    if (
      !name.trim() ||
      name.trim().length > 100 ||
      !/^https:\/\/\S+$/.test(imageUrl.trim()) ||
      imageUrl.trim().length > 2000
    ) {
      setMessage("Renseignez un nom et une URL d’image HTTPS valide.");
      setHasError(true);
      return;
    }
    setSaving(true);
    setMessage("");
    setHasError(false);
    try {
      await createCharacter(user.uid, name, imageUrl, fields);
      setName("");
      setImageUrl("");
      setFields(toCharacterFields());
      setMessage("Personnage créé dans votre compte.");
    } catch {
      setHasError(true);
      setMessage("Impossible de créer le personnage. Réessayez.");
    } finally {
      setSaving(false);
    }
  };
  return {
    name,
    setName,
    imageUrl,
    setImageUrl,
    fields,
    setFields,
    saving,
    message,
    hasError,
    submit,
  };
}
