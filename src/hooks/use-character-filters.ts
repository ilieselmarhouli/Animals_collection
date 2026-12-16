import {
  listClans,
  matchesFilters,
  paginateCharacters,
  type Character,
  type CharacterFilter,
} from "@/models/character";
import { useState } from "react";

export function useCharacterFilters(items: Character[]) {
  const [selectedPage, setPage] = useState(1);
  const [filters, updateFilters] = useState<CharacterFilter>({
    name: "",
    sex: "",
    clan: "",
  });

  const clans = listClans(items, filters.clan);
  const filteredCharacters = items.filter((character) =>
    matchesFilters(character, filters),
  );

  const { page, totalPages, paginatedCharacters } = paginateCharacters(
    filteredCharacters,
    selectedPage,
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
