import { useEffect, useState } from "react";

import { Favorite } from "@/models/favorite";
import { subscribeToFavorites } from "@/services/favorite-service";

export type FavoritesState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; favorites: Favorite[] };

export function useRealtimeFavorites(uid: string | null) {
  const [ownerUid, setOwnerUid] = useState<string | null>(null);
  const [state, setState] = useState<FavoritesState>({
    status: "loading",
  });

  useEffect(() => {
    setOwnerUid(uid);
    setState({ status: "loading" });
    if (!uid) return;
    const unsubscribe = subscribeToFavorites(
      uid,
      (favorites) => setState({ status: "success", favorites }),
      () =>
        setState({
          status: "error",
          message: "Favoris indisponibles",
        }),
    );
    return unsubscribe;
  }, [uid]);

  return ownerUid === uid ? state : { status: "loading" } as FavoritesState;
}