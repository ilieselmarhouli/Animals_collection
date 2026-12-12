import { useState } from "react";

import { isValidEmail, isValidPassword } from "@/models/auth";
import { FormState } from "@/models/form";
import { validatePseudo } from "@/models/user";
import { authErrorMessage, signUp } from "@/services/auth-service";

export function useRegisterForm() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  const submit = async () => {
    if (formState.status === "submitting") return;

    const pseudoError = validatePseudo(displayName);
    if (pseudoError) {
      setFormState({ status: "error", message: pseudoError });
      return;
    }
    if (!isValidEmail(email)) {
      setFormState({ status: "error", message: "Adresse email invalide." });
      return;
    }
    if (!isValidPassword(password)) {
      setFormState({
        status: "error",
        message: "Le mot de passe doit contenir au moins 6 caractères.",
      });
      return;
    }

    setFormState({ status: "submitting" });

    try {
      await signUp(email, password, displayName);
      setFormState({ status: "idle" });
    } catch (error) {
      setFormState({ status: "error", message: authErrorMessage(error) });
    }
  };

  return {
    displayName,
    email,
    password,
    setDisplayName,
    setEmail,
    setPassword,
    formState,
    submit,
  };
}
