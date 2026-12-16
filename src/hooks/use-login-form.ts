import { useState } from "react";

import { validateCredentials } from "@/models/auth";
import { FormState } from "@/models/form";
import { authErrorMessage, signIn } from "@/services/auth-service";

export function useLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  const submit = async () => {
    if (formState.status === "submitting") return;

    const credentialsError = validateCredentials(email, password);
    if (credentialsError) {
      setFormState({ status: "error", message: credentialsError });
      return;
    }

    setFormState({ status: "submitting" });

    try {
      await signIn(email, password);
      setFormState({ status: "idle" });
    } catch (error) {
      setFormState({ status: "error", message: authErrorMessage(error) });
    }
  };

  return { email, password, setEmail, setPassword, formState, submit };
}
