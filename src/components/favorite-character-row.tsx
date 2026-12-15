import { CharacterCard } from "@/components/character-card";
import { FavoriteNote } from "@/components/favorite-note";
import type { Character } from "@/models/character";
import { StyleSheet, View } from "react-native";

type FavoriteCharacterRowProps = {
  characters: Character[];
  numColumns: number;
};

export function FavoriteCharacterRow({
  characters,
  numColumns,
}: FavoriteCharacterRowProps) {
  const width = `${100 / numColumns}%` as const;

  return (
    <View style={styles.row}>
      {characters.map((character) => (
        <View key={String(character.id)} style={[styles.card, { width }]}>
          <CharacterCard character={character} />
          <FavoriteNote
            characterId={String(character.id)}
            characterName={character.name}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row" },
  card: { padding: 8 },
});
