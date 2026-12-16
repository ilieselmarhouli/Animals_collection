import { findCustomCharacter } from "@/services/custom-characters-service";
import type { Character, CharacterDetail } from "@/models/character";

const SITE_URL = "https://dattebayo-api.onrender.com/characters";

export async function hasAvailableImage(imageUrl: string): Promise<boolean> {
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

async function fetchCharactersResponse(limit: number) {
  const response = await fetch(`${SITE_URL}?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }
  const body: {
    characters: CharacterResponse[];
    total: number;
    pageSize: number;
  } = await response.json();

  return body;
}

export async function fetchCharacters(): Promise<Character[]> {
  let body = await fetchCharactersResponse(1);
  if (body.characters.length < body.total) {
    body = await fetchCharactersResponse(body.total);
  }
  if (body.characters.length < body.total) {
    throw new Error("Le catalogue reçu est incomplet.");
  }
  return body.characters.map(toCharacterDetail);
}

export async function fetchCharacter(
  id: string,
): Promise<Character | undefined> {
  if (id.startsWith("custom-")) return findCustomCharacter(id);
  const response = await fetch(`${SITE_URL}/${encodeURIComponent(id)}`);
  if (response.status === 404) return undefined;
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
    sex?: "Male" | "Female";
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
