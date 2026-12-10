import type { CharacterFilter } from "@/models/character";
import { StyleSheet, TextInput, View } from "react-native";

type CharacterFiltersProps = {
  filters: CharacterFilter;
  onFiltersChange: (filters: CharacterFilter) => void;
};

export function CharacterFilters({
  filters,
  onFiltersChange,
}: CharacterFiltersProps) {
  return (
    <View style={styles.container}>
      <TextInput
        accessibilityLabel="Rechercher un personnage"
        placeholder="Rechercher un personnage"
        value={filters.name ?? ""}
        onChangeText={(name) =>
          onFiltersChange({ ...filters, name })
        }
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 12,
    color: "#111",
    backgroundColor: "#fff",
  },
});