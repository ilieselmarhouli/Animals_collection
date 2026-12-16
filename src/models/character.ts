export type Character = {
  id: number | string;
  createdBy?: string;
  name: string;
  images: string[];
  sex?: "Male" | "Female" | "";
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

export const MAX_CHARACTER_NAME_LENGTH = 100;
export const MAX_IMAGE_URL_LENGTH = 2000;
const CHARACTER_SEXES = ["", "Male", "Female"];

export function toCharacterFields(
  fields: Partial<CharacterFields> = {},
): CharacterFields {
  return {
    sex: fields.sex ?? "",
    birthdate: fields.birthdate?.trim() ?? "",
    clan: fields.clan?.trim() ?? "",
    affiliation: fields.affiliation?.trim() ?? "",
    occupation: fields.occupation?.trim() ?? "",
    firstEpisode: fields.firstEpisode?.trim() ?? "",
    natures: fields.natures?.trim() ?? "",
    jutsu: fields.jutsu?.trim() ?? "",
  };
}

export function validateCharacter(
  name: string,
  imageUrl: string,
  details: Partial<CharacterFields>,
): string | null {
  const trimmedName = name.trim();
  const trimmedUrl = imageUrl.trim();
  if (!trimmedName || trimmedName.length > MAX_CHARACTER_NAME_LENGTH)
    return `Renseignez un nom de ${MAX_CHARACTER_NAME_LENGTH} caractères maximum.`;
  if (
    !/^https:\/\/\S+$/.test(trimmedUrl) ||
    trimmedUrl.length > MAX_IMAGE_URL_LENGTH
  )
    return "Renseignez une URL d’image HTTPS valide.";
  const fields = toCharacterFields(details);
  if (!CHARACTER_SEXES.includes(fields.sex)) return "Sexe invalide.";
  for (const key of Object.keys(
    CHARACTER_FIELD_LIMITS,
  ) as (keyof CharacterFields)[]) {
    if (fields[key].length > CHARACTER_FIELD_LIMITS[key])
      return `Le champ ${key} est trop long.`;
  }
  return null;
}

export function mainImageUrl(character: Character): string | null {
  const url = character.images?.[0]?.trim();
  return url && url !== "false" ? url : null;
}

export function unavailableCharacter(id: string): Character {
  return { id, name: "Personnage indisponible", images: [] };
}

export type CharacterFilter = {
  name?: string;
  sex?: string;
  clan?: string;
};

function clansOf(character: Character): string[] {
  return (character.clan ?? "")
    .split(",")
    .map((clan) => clan.trim())
    .filter(Boolean);
}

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
    !clan || clansOf(character).some((value) => value.toLowerCase() === clan);

  return matchesName && matchesSex && matchesClan;
}


export function listClans(
  characters: Character[],
  selectedClan?: string,
): string[] {
  const clans = characters.flatMap(clansOf);
  if (selectedClan) clans.push(selectedClan);
  return [...new Set(clans)].sort((first, second) =>
    first.localeCompare(second),
  );
}

const PAGE_SIZE = 20;

export type CharacterPage = {
  page: number;
  totalPages: number;
  paginatedCharacters: Character[];
};

export function paginateCharacters(
  characters: Character[],
  selectedPage: number,
): CharacterPage {
  const totalPages = Math.max(1, Math.ceil(characters.length / PAGE_SIZE));
  const page = Math.min(selectedPage, totalPages);
  return {
    page,
    totalPages,
    paginatedCharacters: characters.slice(
      (page - 1) * PAGE_SIZE,
      page * PAGE_SIZE,
    ),
  };
}
