import { useState } from "react";

import { validatePassword } from "@/models/auth";
import { FormState } from "@/models/form";
import { authErrorMessage, deleteAccount } from "@/services/auth-service";

export function useDeleteAccount() {
  const [confirming, setConfirming] = useState(false);
  const [password, setPassword] = useState("");
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  const start = () => {
    setPassword("");
    setFormState({ status: "idle" });
    setConfirming(true);
  };

  const cancel = () => {
    setPassword("");
    setConfirming(false);
  };

  const submit = async () => {
    if (formState.status === "submitting") return;

    const error = validatePassword(password);
    if (error) {
      setFormState({ status: "error", message: error });
      return;
    }

    setFormState({ status: "submitting" });
    try {
      await deleteAccount(password);
    } catch (e) {
      setFormState({ status: "error", message: authErrorMessage(e) });
    }
  };

  return { confirming, password, setPassword, formState, start, cancel, submit };
}
