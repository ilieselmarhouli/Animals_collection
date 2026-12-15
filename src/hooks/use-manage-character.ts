import { useState } from "react";
import { toCharacterFields, type CharacterDetail } from "@/models/character";
import {
  deleteCustomCharacter,
  updateCustomCharacter,
} from "@/services/custom-characters-service";

export function useManageCharacter(character: CharacterDetail) {
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [name, setName] = useState(character.name);
  const [imageUrl, setImageUrl] = useState(character.images[0] ?? "");
  const [fields, setFields] = useState(() => toCharacterFields(character));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const startEditing = () => {
    if (busy) return;
    setName(character.name);
    setImageUrl(character.images[0] ?? "");
    setFields(toCharacterFields(character));
    setEditing(true);
    setConfirmDelete(false);
    setError("");
  };

  const cancelEditing = () => {
    if (!busy) setEditing(false);
  };

  const requestDelete = () => {
    if (!busy && !editing) setConfirmDelete(true);
  };

  const cancelDelete = () => {
    if (!busy) setConfirmDelete(false);
  };

  const perform = async (remove: boolean) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      if (remove) await deleteCustomCharacter(String(character.id));
      else
        await updateCustomCharacter(
          String(character.id),
          name,
          imageUrl,
          fields,
        );
      setEditing(false);
    } catch {
      setError(
        "Impossible de sauvegarder. Vérifiez le nom, le lien HTTPS et vos permissions.",
      );
    } finally {
      setBusy(false);
    }
  };

  return {
    editing,
    confirmDelete,
    name,
    setName,
    imageUrl,
    setImageUrl,
    fields,
    setFields,
    busy,
    error,
    startEditing,
    cancelEditing,
    requestDelete,
    cancelDelete,
    save: () => perform(false),
    remove: () => perform(true),
  };
}
