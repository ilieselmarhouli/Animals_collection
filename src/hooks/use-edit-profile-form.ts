import { useState } from "react";

import { FormState } from "@/models/form";
import { UserProfile, validatePseudo } from "@/models/user";
import { authErrorMessage } from "@/services/auth-service";
import { saveProfile } from "@/services/profile-service";

export function useEditProfileForm(profile: UserProfile | null) {
  const [editing, setEditing] = useState(false);
  const [pseudo, setPseudo] = useState("");
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  const startEditing = () => {
    if (!profile) return;
    setPseudo(profile.pseudo);
    setFormState({ status: "idle" });
    setEditing(true);
  };

  const cancel = () => setEditing(false);

  const submit = async () => {
    if (!profile || formState.status === "submitting") return;

    const error = validatePseudo(pseudo);
    if (error) {
      setFormState({ status: "error", message: error });
      return;
    }

    setFormState({ status: "submitting" });
    try {
      await saveProfile({ ...profile, pseudo });
      setFormState({ status: "success" });
      setEditing(false);
    } catch (e) {
      setFormState({ status: "error", message: authErrorMessage(e) });
    }
  };

  return {
    editing,
    pseudo,
    setPseudo,
    formState,
    startEditing,
    cancel,
    submit,
    clearSuccess: () => setFormState({ status: "idle" }),
  };
}
