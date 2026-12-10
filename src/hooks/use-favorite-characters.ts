import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useFavorites } from "@/hooks/use-favorites";
import type { Character } from "@/models/character";
import { fetchCharacter } from "@/services/characters-service";

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; data: Character[] };

export function useFavoriteCharacters() {
  const { user } = useAuth();
  const { favorites, status } = useFavorites();
  const ids = JSON.stringify(favorites.map((favorite) => favorite.characterId));
  const owner = user?.uid ?? "";
  const key = `${owner}:${ids}`;
  const [result, setResult] = useState<{ key: string; state: State } | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (status !== "success") return;
    let active = true;
    setResult({ key, state: { status: "loading" } });
    const characterIds: string[] = JSON.parse(ids);
    Promise.all(characterIds.map(fetchCharacter)).then(
      (data) => {
        if (active) setResult({ key, state: { status: "success", data } });
      },
      () => {
        if (active) setResult({ key, state: { status: "error" } });
      },
    );
    return () => { active = false; };
  }, [ids, key, status, attempt]);

  const state: State = status === "error"
    ? { status: "error" }
    : status !== "success" || result?.key !== key
      ? { status: "loading" }
      : result.state;

  return { state, reload: () => setAttempt((value) => value + 1) };
}