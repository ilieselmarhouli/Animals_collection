import type { Character } from "@/models/character";
import { fetchCharacters } from "@/services/characters-service";
import { useCallback, useEffect, useRef, useState } from "react";

type CharactersState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: Character[] };

export function useCharacters() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const requestId = useRef(0);
  const [state, setState] = useState<CharactersState>({
    status: "loading",
  });

  const reload = useCallback(async () => {
    const currentRequest = ++requestId.current;
    setState({ status: "loading" });

    try {
      const body = await fetchCharacters(page);
      if (currentRequest !== requestId.current) return;
      setTotalPages(Math.max(1, Math.ceil(body.total / body.pageSize)));
      setState({ status: "success", data: body.characters });
    } catch {
      if (currentRequest !== requestId.current) return;
      setState({
        status: "error",
        message: "Impossible de récupérer les personnages.",
      });
    }
  }, [page]);

  useEffect(() => {
    void reload();
    return () => { requestId.current += 1; };
  }, [reload]);

  const previousPage = () => {
    if (state.status === "success") setPage((current) => Math.max(1, current - 1));
  };
  const nextPage = () => {
    if (state.status === "success") setPage((current) => Math.min(totalPages, current + 1));
  };

  return { state, reload, page, totalPages, previousPage, nextPage };
}