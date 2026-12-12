import { useCustomCharacters } from "@/hooks/use-custom-characters";
import { CharacterCard } from "@/components/character-card";
import { CharacterFilters } from "@/components/character-filters";
import { CharactersStatus } from "@/components/characters-status";
import { useCharacterFilters } from "@/hooks/use-character-filters";
import { useCharacters } from "@/hooks/use-characters";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

export default function Index() {
  const { characters: customCharacters, error: customError } =
    useCustomCharacters();
  const { width } = useWindowDimensions();
  const { state, reload, page, totalPages, previousPage, nextPage } =
    useCharacters();

  const { filters, setFilters, filteredCharacters } = useCharacterFilters([
    ...customCharacters,
    ...(state.status === "success" ? state.data : []),
  ]);

  const visibleCharacters = filteredCharacters.filter((character) => {
    const imageSrc = character.images?.[0]?.trim();
    return imageSrc && imageSrc !== "false";
  });

  const numColumns = width >= 1100 ? 3 : width >= 768 ? 2 : 1;

  if (state.status === "loading") {
    return <CharactersStatus status="loading" />;
  }

  if (state.status === "error") {
    return (
      <CharactersStatus
        status="error"
        message={state.message}
        onRetry={() => void reload()}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.catalog}>
        <Text style={styles.title}>Les personnages de Naruto</Text>

        {customError && (
          <Text>Les personnages partagés sont indisponibles.</Text>
        )}
        <CharacterFilters filters={filters} onFiltersChange={setFilters} />

        <View style={styles.toolbar}>
          <Button
            title="Précédent"
            onPress={previousPage}
            disabled={page <= 1}
          />
          <Text style={styles.count}>
            Page {page} / {totalPages}
          </Text>
          <Button
            title="Suivant"
            onPress={nextPage}
            disabled={page >= totalPages}
          />
        </View>

        <FlatList
          key={numColumns}
          data={visibleCharacters}
          numColumns={numColumns}
          keyExtractor={(item) => String(item.id)}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View
              style={[styles.cardContainer, { width: `${100 / numColumns}%` }]}
            >
              <CharacterCard character={item} />
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyMessage}>
              Aucun personnage ne correspond à votre recherche.
            </Text>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  catalog: {
    flex: 1,
    width: "100%",
    maxWidth: 1200,
    alignSelf: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111",
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  toolbar: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  count: {
    color: "#444",
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 24,
  },
  cardContainer: {
    padding: 8,
  },
  emptyMessage: {
    padding: 24,
    textAlign: "center",
    color: "#555",
  },
});
