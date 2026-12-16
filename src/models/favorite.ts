import type { Character } from "@/models/character";

export const MAX_FAVORITE_NOTE_LENGTH = 500;

export function isValidFavoriteNote(note: string): boolean {
  return note.length <= MAX_FAVORITE_NOTE_LENGTH;
}

export type Favorite = {
  characterId: string;
  note: string;
  createdAt: number;
};

export type FavoriteSection = {
  key: string;
  title: string;
  data: Character[];
};

export function groupFavoritesByDate(
  favorites: Favorite[],
  characters: Character[],
  referenceDate: number,
): FavoriteSection[] {
  const today = new Date(referenceDate);
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const sections: FavoriteSection[] = [
    { key: "today", title: "Aujourd’hui", data: [] },
    { key: "yesterday", title: "Hier", data: [] },
    { key: "older", title: "Plus anciens", data: [] },
  ];
  const charactersById = new Map(
    characters.map((character) => [String(character.id), character]),
  );
  const sortedFavorites = [...favorites].sort(
    (first, second) => second.createdAt - first.createdAt,
  );

  for (const favorite of sortedFavorites) {
    const character = charactersById.get(favorite.characterId);
    if (!character) continue;

    const sectionIndex =
      favorite.createdAt >= today.getTime()
        ? 0
        : favorite.createdAt >= yesterday.getTime()
          ? 1
          : 2;
    sections[sectionIndex].data.push(character);
  }

  return sections.filter((section) => section.data.length > 0);
}

export type FavoriteRow = { key: string; characters: Character[] };

// Découpe une liste en lignes de numColumns personnages, car SectionList
// ne sait pas afficher une grille
export function groupInRows(
  characters: Character[],
  numColumns: number,
): FavoriteRow[] {
  const rows: FavoriteRow[] = [];
  for (let start = 0; start < characters.length; start += numColumns) {
    rows.push({
      key: String(characters[start].id),
      characters: characters.slice(start, start + numColumns),
    });
  }
  return rows;
}
