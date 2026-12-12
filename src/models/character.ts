export type Character = {
  id: number | string;
  createdBy?: string;
  name: string;
  images: string[];
};

export type CharacterFilter = {
  name?: string;
};

export function matchesFilters(
  character: Character,
  filters: CharacterFilter,
): boolean {
  const search = filters.name?.trim().toLowerCase();
  const matchesName =
    !search || character.name.toLowerCase().includes(search);
  return matchesName;
}