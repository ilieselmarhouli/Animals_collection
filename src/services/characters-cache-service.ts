import AsyncStorage from "@react-native-async-storage/async-storage";

import type { Character } from "@/models/character";

const CACHE_KEY = "characters-cache-v1";

function toCachedCharacter(character: Character): Character {
  return {
    id: character.id,
    name: character.name,
    images: character.images,
    sex: character.sex,
    clan: character.clan,
  };
}

export async function readCachedCharacters(): Promise<Character[] | null> {
  try {
    const json = await AsyncStorage.getItem(CACHE_KEY);
    if (!json) return null;
    const characters: unknown = JSON.parse(json);
    return Array.isArray(characters) && characters.length > 0
      ? characters
      : null;
  } catch {
    return null;
  }
}

export async function saveCachedCharacters(
  characters: Character[],
): Promise<void> {
  try {
    await AsyncStorage.setItem(
      CACHE_KEY,
      JSON.stringify(characters.map(toCachedCharacter)),
    );
  } catch {
  }
}
