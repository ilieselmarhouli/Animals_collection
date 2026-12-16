import { useState } from "react";

import { validateCredentials } from "@/models/auth";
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
    const credentialsError = validateCredentials(email, password);
    if (credentialsError) {
      setFormState({ status: "error", message: credentialsError });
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
