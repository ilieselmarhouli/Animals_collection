import { useAuth } from "@/hooks/use-auth";
import { useRealtimeFavorites } from "@/hooks/use-realtime-favorites";
import { Favorite } from "@/models/favorite";
import {
  addFavorite,
  removeFavorite,
  updateFavoriteNote,
} from "@/services/favorite-service";
import { createContext, ReactNode } from "react";

export type FavoritesContextValue = {
  favorites: Favorite[];
  status: "loading" | "error" | "success";
  isFavorite: (id: string) => boolean;
  noteOf: (id: string) => string;
  toggleFavorite: (id: string) => Promise<void>;
  updateNote: (id: string, note: string) => Promise<void>;
};

export const FavoritesContext = createContext<FavoritesContextValue | null>(
  null,
);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const state = useRealtimeFavorites(user ? user.uid : null);
  const favorites = user && state.status === "success" ? state.favorites : [];

  const isFavorite = (id: string) =>
    favorites.some((f) => f.characterId === id);
  const noteOf = (id: string) =>
    favorites.find((f) => f.characterId === id)?.note ?? "";

  const toggleFavorite = async (id: string) => {
    if (!user || state.status !== "success")
      throw new Error("Favoris indisponibles.");
    if (isFavorite(id)) await removeFavorite(user.uid, id);
    else await addFavorite(user.uid, id);
  };
  const updateNote = async (id: string, note: string) => {
    if (!user || state.status !== "success" || !isFavorite(id))
      throw new Error("Favori indisponible.");
    await updateFavoriteNote(user.uid, id, note);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        status: state.status,
        isFavorite,
        noteOf,
        toggleFavorite,
        updateNote,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
