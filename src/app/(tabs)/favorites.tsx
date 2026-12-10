import { CharacterCard } from "@/components/character-card";
import { CharactersStatus } from "@/components/characters-status";
import { useFavoriteCharacters } from "@/hooks/use-favorite-characters";
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from "react-native";

export default function FavoritesScreen() {
  const { state, reload } = useFavoriteCharacters();
  const { width } = useWindowDimensions();
  const numColumns = width >= 1100 ? 3 : width >= 768 ? 2 : 1;

  if (state.status === "loading") return <CharactersStatus status="loading" />;
  if (state.status === "error") {
    return <CharactersStatus status="error" message="Impossible de charger les favoris." onRetry={reload} />;
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Mes personnages favoris</Text>
      <FlatList
        key={numColumns}
        data={state.data}
        numColumns={numColumns}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.card, { width: `${100 / numColumns}%` }]}>
            <CharacterCard character={item} />
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Vous n’avez pas encore de personnage favori.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f5f5f5", width: "100%", maxWidth: 1200, alignSelf: "center" },
  title: { fontSize: 26, fontWeight: "bold", padding: 24 },
  list: { paddingHorizontal: 8, paddingBottom: 24 },
  card: { padding: 8 },
  empty: { padding: 24, textAlign: "center" },
});