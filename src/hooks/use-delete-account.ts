import { useState } from "react";

import { authErrorMessage, deleteAccount } from "@/services/auth-service";

export function useDeleteAccount() {
  const [deleting, setDeleting] = useState(false);

  const remove = async (): Promise<string | null> => {
    setDeleting(true);
    try {
      await deleteAccount();
      return null;
    } catch (error) {
      return authErrorMessage(error);
    } finally {
      setDeleting(false);
    }
  };

  return { deleting, remove };
}
