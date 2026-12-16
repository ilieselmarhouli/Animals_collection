import { mainImageUrl, type Character } from "@/models/character";
import {
  readCachedCharacters,
  saveCachedCharacters,
} from "@/services/characters-cache-service";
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
  const loaded = useRef(false);
  const [imageAvailability, setImageAvailability] = useState(
    () => new Map<string, boolean>(),
  );
  const [state, setState] = useState<CharactersState>({
    status: "loading",
  });

  const reload = useCallback(async () => {
    const currentRequest = ++requestId.current;
    setState((current) =>
      current.status === "success" ? current : { status: "loading" },
    );
    setImageAvailability(new Map());

    const cached = await readCachedCharacters();
    if (currentRequest !== requestId.current) return;
    if (cached) setState({ status: "success", data: cached });

    try {
      const characters = await fetchCharacters();
      if (currentRequest !== requestId.current) return;
      loaded.current = true;
      setState({ status: "success", data: characters });
      void saveCachedCharacters(characters);
    } catch {
      if (currentRequest !== requestId.current || cached) return;
      setState({
        status: "error",
        message: "Impossible de récupérer les personnages.",
      });
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Déjà chargé : on garde la liste en revenant d'un détail
      if (!loaded.current) void reload();
      return () => {
        requestId.current += 1;
      };
    }, [reload]),
  );

  const characters = [
    ...customCharacters,
    ...(state.status === "success" ? state.data : []),
  ].filter((character) => {
    const url = mainImageUrl(character);
    return url !== null && imageAvailability.get(url) !== false;
  });
  const pagination = useCharacterFilters(characters);
  const pageUrls = pagination.paginatedCharacters
    .map(mainImageUrl)
    .filter((url) => url !== null);
  const imageUrls = JSON.stringify([...new Set(pageUrls)]);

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
    pageUrls.some((url) => !imageAvailability.has(url));

  return {
    ...pagination,
    state,
    reload,
    checkingImages,
    totalResults: pagination.filteredCharacters.length,
    // Les cartes s'affichent sans attendre la vérification des images
    visibleCharacters: pagination.paginatedCharacters,
  };
}
