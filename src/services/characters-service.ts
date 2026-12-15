import {
  fetchCustomCharacter,
  findCustomCharacter,
} from "@/services/custom-characters-service";
import type { Character, CharacterDetail } from "@/models/character";

const SITE_URL = "https://dattebayo-api.onrender.com/characters";

async function hasAvailableImage(character: Character): Promise<boolean> {
  const imageUrl = character.images?.[0]?.trim();
  if (!imageUrl || imageUrl === "false") return false;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(imageUrl, {
      method: "HEAD",
      signal: controller.signal,
    });
    return response.status !== 404 && response.status !== 410;
  } catch {
    return true;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchCharacters(page = 1): Promise<{
  characters: Character[];
  total: number;
  pageSize: number;
}> {
  const response = await fetch(`${SITE_URL}?page=${page}&limit=20`);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }
  const body: {
    characters: Character[];
    total: number;
    pageSize: number;
  } = await response.json();

  const availableImages = await Promise.all(
    body.characters.map(hasAvailableImage),
  );

  return {
    ...body,
    characters: body.characters.filter((_, index) => availableImages[index]),
  };
}

export async function fetchCharacter(id: string): Promise<Character> {
  if (id.startsWith("custom-")) return fetchCustomCharacter(id);
  const response = await fetch(`${SITE_URL}/${encodeURIComponent(id)}`);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const character: Character = await response.json();
  return character;
}

// L'API renvoie certains champs sous forme de texte ou de liste selon le personnage
type ApiText = string | string[];

type CharacterResponse = {
  id: number;
  name: string;
  images: string[];
  debut?: { anime?: string };
  natureType?: string[];
  jutsu?: string[];
  personal?: {
    sex?: string;
    birthdate?: string;
    clan?: ApiText;
    affiliation?: ApiText;
    occupation?: ApiText;
  };
};

function toText(value?: ApiText): string | undefined {
  return Array.isArray(value) ? value.join(", ") : value;
}

function toCharacterDetail(body: CharacterResponse): CharacterDetail {
  return {
    id: body.id,
    name: body.name,
    images: body.images,
    sex: body.personal?.sex,
    birthdate: body.personal?.birthdate,
    clan: toText(body.personal?.clan),
    affiliation: toText(body.personal?.affiliation),
    occupation: toText(body.personal?.occupation),
    firstEpisode: body.debut?.anime,
    natures: toText(body.natureType),
    jutsu: toText(body.jutsu),
  };
}

export async function fetchCharacterDetail(
  id: string,
): Promise<CharacterDetail | undefined> {
  if (id.startsWith("custom-")) return findCustomCharacter(id);
  // Les identifiants de l'API sont des nombres
  if (!/^\d+$/.test(id)) return undefined;

  const response = await fetch(`${SITE_URL}/${id}`);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const body: CharacterResponse = await response.json();
  return toCharacterDetail(body);
}
