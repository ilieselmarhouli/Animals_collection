import {
  matchesFilters,
  type Character,
  type CharacterFilter,
} from "@/models/character";
import { useState } from "react";

const PAGE_SIZE = 20;

export function useCharacterFilters(items: Character[]) {
  const [selectedPage, setPage] = useState(1);
  const [filters, updateFilters] = useState<CharacterFilter>({
    name: "",
    sex: "",
    clan: "",
  });

  const clans = Array.from(
    new Set([
      ...items.flatMap((character) =>
        (character.clan ?? "")
          .split(",")
          .map((clan) => clan.trim())
          .filter(Boolean),
      ),
      ...(filters.clan ? [filters.clan] : []),
    ]),
  ).sort((first, second) => first.localeCompare(second));

  const filteredCharacters = items.filter((character) =>
    matchesFilters(character, filters),
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCharacters.length / PAGE_SIZE),
  );
  const page = Math.min(selectedPage, totalPages);
  const paginatedCharacters = filteredCharacters.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const setFilters = (nextFilters: CharacterFilter) => {
    updateFilters(nextFilters);
    setPage(1);
  };

  return {
    filters,
    setFilters,
    filteredCharacters,
    paginatedCharacters,
    clans,
    page,
    totalPages,
    previousPage: () => setPage(Math.max(1, page - 1)),
    nextPage: () => setPage(Math.min(totalPages, page + 1)),
  };
}
