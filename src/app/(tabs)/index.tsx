import { ActivityIndicator, Button, Text } from "react-native-paper";
import { useCustomCharacters } from "@/hooks/use-custom-characters";
import { CharacterCard } from "@/components/character-card";
import { CharacterFilters } from "@/components/character-filters";
import { CharactersStatus } from "@/components/characters-status";
import { FavoritesCount } from "@/components/favorites-count";
import { useCharacters } from "@/hooks/use-characters";
import { FlatList, StyleSheet, View, useWindowDimensions } from "react-native";

export default function Index() {
  const { characters: customCharacters, error: customError } =
    useCustomCharacters();
  const { width } = useWindowDimensions();
  const {
    state,
    reload,
    filters,
    setFilters,
    clans,
    page,
    totalPages,
    totalResults,
    previousPage,
    nextPage,
    visibleCharacters,
    checkingImages,
  } = useCharacters(customCharacters);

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
        <View style={styles.header}>
          <Text style={styles.title}>Les personnages de Naruto</Text>
          <FavoritesCount />
        </View>

        {customError && (
          <Text>Vos personnages personnels sont indisponibles.</Text>
        )}
        <CharacterFilters
          filters={filters}
          onFiltersChange={setFilters}
          clans={clans}
        />

        <View style={styles.toolbar}>
          <Button
            mode="outlined"
            compact
            onPress={previousPage}
            disabled={page <= 1 || checkingImages}
          >
            Précédent
          </Button>
          <Text style={styles.count}>
            Page {page} / {totalPages} · {totalResults} résultat
            {totalResults !== 1 ? "s" : ""}
          </Text>
          <Button
            mode="outlined"
            compact
            onPress={nextPage}
            disabled={page >= totalPages || checkingImages}
          >
            Suivant
          </Button>
        </View>

        <FlatList
          key={JSON.stringify([numColumns, page, filters])}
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
            checkingImages ? (
              <ActivityIndicator
                style={styles.emptyMessage}
                accessibilityLabel="Chargement des personnages"
              />
            ) : (
              <Text style={styles.emptyMessage}>
                Aucun personnage ne correspond à votre recherche.
              </Text>
            )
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
  header: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111",
    flexShrink: 1,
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
