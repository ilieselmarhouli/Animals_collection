import { Text } from "react-native-paper";
import { FavoriteCharacterRow } from "@/components/favorite-character-row";
import { CharactersStatus } from "@/components/characters-status";
import { useFavoriteCharacters } from "@/hooks/use-favorite-characters";
import {
  SectionList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

export default function FavoritesScreen() {
  const { width } = useWindowDimensions();
  const numColumns = width >= 1100 ? 3 : width >= 768 ? 2 : 1;
  const { state, sections, reload } = useFavoriteCharacters(numColumns);

  if (state.status === "loading") return <CharactersStatus status="loading" />;
  if (state.status === "error") {
    return (
      <CharactersStatus
        status="error"
        message="Impossible de charger les favoris."
        onRetry={reload}
      />
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Mes personnages favoris</Text>
      <SectionList
        key={numColumns}
        sections={sections}
        keyExtractor={(item) => item.key}
        stickySectionHeadersEnabled
        keyboardShouldPersistTaps="handled"
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section }) => (
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <FavoriteCharacterRow
            characters={item.characters}
            numColumns={numColumns}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Vous n’avez pas encore de personnage favori.
          </Text>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    width: "100%",
    maxWidth: 1200,
    alignSelf: "center",
  },
  title: { fontSize: 26, fontWeight: "bold", padding: 24 },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 8, paddingBottom: 24 },
  sectionTitle: {
    padding: 16,
    fontSize: 20,
    fontWeight: "600",
    color: "#111",
    backgroundColor: "#f5f5f5",
  },
  empty: { padding: 24, textAlign: "center" },
});
