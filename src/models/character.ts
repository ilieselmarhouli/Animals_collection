export type Character = {
  id: number | string;
  createdBy?: string;
  name: string;
  images: string[];
};

export type CharacterDetail = Character & {
  sex?: string;
  birthdate?: string;
  clan?: string;
  affiliation?: string;
  occupation?: string;
  firstEpisode?: string;
  natures?: string;
  jutsu?: string;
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