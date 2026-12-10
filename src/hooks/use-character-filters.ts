import {
  matchesFilters,
  type Character,
  type CharacterFilter,
} from "@/models/character";
import { useState } from "react";

export function useCharacterFilters(items: Character[]) {
  const [filters, setFilters] = useState<CharacterFilter>({
    name: "",
  });

  const filteredCharacters = items.filter((character) =>
    matchesFilters(character, filters)
  );

  return { filters, setFilters, filteredCharacters };
}