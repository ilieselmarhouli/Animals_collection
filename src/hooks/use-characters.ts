import type { Character } from "@/models/character";
import {
  fetchCharacters,
  hasAvailableImage,
} from "@/services/characters-service";
import { useCharacterFilters } from "@/hooks/use-character-filters";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

type CharactersState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: Character[] };

export function useCharacters(customCharacters: Character[] = []) {
  const requestId = useRef(0);
  const [imageAvailability, setImageAvailability] = useState(
    () => new Map<string, boolean>(),
  );
  const [state, setState] = useState<CharactersState>({
    status: "loading",
  });

  const reload = useCallback(async () => {
    const currentRequest = ++requestId.current;
    setState({ status: "loading" });
    setImageAvailability(new Map());

    try {
      const characters = await fetchCharacters();
      if (currentRequest !== requestId.current) return;
      setState({ status: "success", data: characters });
    } catch {
      if (currentRequest !== requestId.current) return;
      setState({
        status: "error",
        message: "Impossible de récupérer les personnages.",
      });
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void reload();
      return () => {
        requestId.current += 1;
      };
    }, [reload]),
  );

  const characters = [
    ...customCharacters,
    ...(state.status === "success" ? state.data : []),
  ].filter((character) => {
    const url = character.images?.[0]?.trim();
    return url && url !== "false" && imageAvailability.get(url) !== false;
  });
  const pagination = useCharacterFilters(characters);
  const imageUrls = JSON.stringify([
    ...new Set(
      pagination.paginatedCharacters.map((character) =>
        character.images[0].trim(),
      ),
    ),
  ]);

  useEffect(() => {
    if (state.status !== "success") return;
    const urls: string[] = JSON.parse(imageUrls);
    const uncheckedUrls = urls.filter((url) => !imageAvailability.has(url));
    if (uncheckedUrls.length === 0) return;
    let active = true;

    Promise.all(
      uncheckedUrls.map(
        async (url) => [url, await hasAvailableImage(url)] as const,
      ),
    ).then((results) => {
      if (!active) return;
      setImageAvailability((previous) => new Map([...previous, ...results]));
    });

    return () => {
      active = false;
    };
  }, [imageUrls, imageAvailability, state.status]);

  const checkingImages =
    state.status === "success" &&
    pagination.paginatedCharacters.some(
      (character) => !imageAvailability.has(character.images[0].trim()),
    );

  return {
    ...pagination,
    state,
    reload,
    checkingImages,
    totalResults: pagination.filteredCharacters.length,
    visibleCharacters: checkingImages ? [] : pagination.paginatedCharacters,
  };
}
