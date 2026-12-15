export type Character = {
  id: number | string;
  createdBy?: string;
  name: string;
  images: string[];
  sex?: string;
  clan?: string;
};

export type CharacterDetail = Character & {
  birthdate?: string;
  affiliation?: string;
  occupation?: string;
  firstEpisode?: string;
  natures?: string;
  jutsu?: string;
};

export type CharacterFields = Required<
  Pick<
    CharacterDetail,
    | "sex"
    | "birthdate"
    | "clan"
    | "affiliation"
    | "occupation"
    | "firstEpisode"
    | "natures"
    | "jutsu"
  >
>;

export const CHARACTER_FIELD_LIMITS: Record<keyof CharacterFields, number> = {
  sex: 20,
  birthdate: 100,
  clan: 200,
  affiliation: 500,
  occupation: 500,
  firstEpisode: 200,
  natures: 500,
  jutsu: 5000,
};

export function toCharacterFields(
  fields: Partial<CharacterFields> = {},
): CharacterFields {
  return {
    sex: fields.sex?.trim() ?? "",
    birthdate: fields.birthdate?.trim() ?? "",
    clan: fields.clan?.trim() ?? "",
    affiliation: fields.affiliation?.trim() ?? "",
    occupation: fields.occupation?.trim() ?? "",
    firstEpisode: fields.firstEpisode?.trim() ?? "",
    natures: fields.natures?.trim() ?? "",
    jutsu: fields.jutsu?.trim() ?? "",
  };
}

export type CharacterFilter = {
  name?: string;
  sex?: string;
  clan?: string;
};

export function matchesFilters(
  character: Character,
  filters: CharacterFilter,
): boolean {
  const search = filters.name?.trim().toLowerCase();
  const matchesName = !search || character.name.toLowerCase().includes(search);
  const sex = filters.sex?.trim().toLowerCase();
  const clan = filters.clan?.trim().toLowerCase();
  const matchesSex = !sex || character.sex?.trim().toLowerCase() === sex;
  const matchesClan =
    !clan ||
    (character.clan ?? "")
      .split(",")
      .some((value) => value.trim().toLowerCase() === clan);

  return matchesName && matchesSex && matchesClan;
}
