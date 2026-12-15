import { useEffect, useState } from "react";

import { Favorite } from "@/models/favorite";
import { subscribeToFavorites } from "@/services/favorite-service";

export type FavoritesState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; favorites: Favorite[] };

export function useRealtimeFavorites(uid: string | null): FavoritesState {
  const [result, setResult] = useState<{
    uid: string;
    state: FavoritesState;
  } | null>(null);

  useEffect(() => {
    if (!uid) return;
    let active = true;
    const unsubscribe = subscribeToFavorites(
      uid,
      (favorites) => {
        if (active) setResult({ uid, state: { status: "success", favorites } });
      },
      () => {
        if (active)
          setResult({
            uid,
            state: { status: "error", message: "Favoris indisponibles" },
          });
      },
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, [uid]);

  return uid && result?.uid === uid ? result.state : { status: "loading" };
}
