import { useEffect, useState } from "react";

import { useAuth } from "@/hooks/use-auth";
import { defaultProfile, UserProfile } from "@/models/user";
import { subscribeToProfile } from "@/services/profile-service";

export type ProfileState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; profile: UserProfile };

export function useProfile(): ProfileState {
  const { user } = useAuth();
  const [state, setState] = useState<ProfileState>({ status: "loading" });

  useEffect(() => {
    if (!user) return;

    return subscribeToProfile(
      user.uid,
      (profile) =>
        setState({
          status: "success",
          profile: profile ?? defaultProfile(user),
        }),
      () =>
        setState({
          status: "error",
          message: "Impossible de charger le profil.",
        }),
    );
  }, [user]);

  return state;
}
