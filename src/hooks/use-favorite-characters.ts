import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useFavorites } from "@/hooks/use-favorites";
import type { Character } from "@/models/character";
import { groupFavoritesByDate } from "@/models/favorite";
import { fetchCharacter } from "@/services/characters-service";

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; data: Character[] };

export function useFavoriteCharacters(numColumns = 1) {
  const { user } = useAuth();
  const { favorites, status } = useFavorites();
  const ids = JSON.stringify(favorites.map((favorite) => favorite.characterId));
  const owner = user?.uid ?? "";
  const [result, setResult] = useState<{ key: string; state: State } | null>(
    null,
  );
  const [attempt, setAttempt] = useState(0);
  const [referenceDate, setReferenceDate] = useState(() => Date.now());
  const key = `${owner}:${ids}:${attempt}`;

  useEffect(() => {
    const nextDay = new Date(referenceDate);
    nextDay.setHours(24, 0, 0, 0);
    const timeout = setTimeout(
      () => setReferenceDate(Date.now()),
      Math.max(1, nextDay.getTime() - Date.now()),
    );
    return () => clearTimeout(timeout);
  }, [referenceDate]);

  useEffect(() => {
    if (status !== "success" || ids === "[]") return;
    let active = true;
    const characterIds: string[] = JSON.parse(ids);
    Promise.all(characterIds.map(fetchCharacter)).then(
      (characters) => {
        const data = characters.map(
          (character, index) =>
            character ?? {
              id: characterIds[index],
              name: "Personnage indisponible",
              images: [],
            },
        );
        if (active) setResult({ key, state: { status: "success", data } });
      },
      () => {
        if (active) setResult({ key, state: { status: "error" } });
      },
    );
    return () => {
      active = false;
    };
  }, [ids, key, status]);

  const state: State =
    status === "error"
      ? { status: "error" }
      : status === "success" && favorites.length === 0
        ? { status: "success", data: [] }
        : status !== "success" || result?.key !== key
          ? { status: "loading" }
          : result.state;

  const sections = groupFavoritesByDate(
    favorites,
    state.status === "success" ? state.data : [],
    referenceDate,
  ).map((section) => ({
    ...section,
    data: Array.from(
      { length: Math.ceil(section.data.length / numColumns) },
      (_, index) => ({
        key: String(section.data[index * numColumns].id),
        characters: section.data.slice(
          index * numColumns,
          (index + 1) * numColumns,
        ),
      }),
    ),
  }));

  return { state, sections, reload: () => setAttempt((value) => value + 1) };
}
