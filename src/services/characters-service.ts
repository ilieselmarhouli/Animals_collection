import { fetchCustomCharacter } from "@/services/custom-characters-service";
import type { Character } from "@/models/character";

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