import { useState } from "react";
import { useFavorites } from "@/hooks/use-favorites";
import { MAX_FAVORITE_NOTE_LENGTH } from "@/models/favorite";

export function useFavoriteNote(characterId: string) {
  const { isFavorite, noteOf, updateNote, status } = useFavorites();
  const savedNote = noteOf(characterId);
  const [draft, setDraft] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<
    "idle" | "saving" | "success" | "error"
  >("idle");
  const note = draft ?? savedNote;
  const changed = note.trim() !== savedNote;
  const ready = status === "success" && isFavorite(characterId);
  const saving = formStatus === "saving";

  const setNote = (value: string) => {
    setDraft(value);
    setFormStatus("idle");
  };
  const cancel = () => {
    setDraft(null);
    setFormStatus("idle");
  };
  const save = async () => {
    if (!ready || saving || !changed) return;
    if (note.length > MAX_FAVORITE_NOTE_LENGTH) {
      setFormStatus("error");
      return;
    }
    setFormStatus("saving");
    try {
      await updateNote(characterId, note.trim());
      setDraft(null);
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  };

  return { note, setNote, changed, ready, saving, formStatus, save, cancel };
}
