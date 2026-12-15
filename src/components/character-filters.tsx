import type { CharacterFilter } from "@/models/character";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Menu, Text, TextInput } from "react-native-paper";

const sexOptions = [
  { label: "Tous", value: "" },
  { label: "Masculin", value: "Male" },
  { label: "Féminin", value: "Female" },
];

type CharacterFiltersProps = {
  filters: CharacterFilter;
  onFiltersChange: (filters: CharacterFilter) => void;
  clans: string[];
};

export function CharacterFilters({
  filters,
  onFiltersChange,
  clans,
}: CharacterFiltersProps) {
  const [clanMenuVisible, setClanMenuVisible] = useState(false);

  const selectClan = (clan: string) => {
    onFiltersChange({ ...filters, clan });
    setClanMenuVisible(false);
  };

  return (
    <View style={styles.container}>
      <TextInput
        mode="outlined"
        label="Rechercher un personnage"
        accessibilityLabel="Rechercher un personnage"
        placeholder="Rechercher un personnage"
        value={filters.name ?? ""}
        onChangeText={(name) => onFiltersChange({ ...filters, name })}
        style={styles.input}
      />
      <View style={styles.group}>
        <Text style={styles.label}>Sexe</Text>
        <View style={styles.options}>
          {sexOptions.map((option) => {
            const selected = (filters.sex ?? "") === option.value;
            return (
              <Button
                key={option.value}
                mode={selected ? "contained" : "outlined"}
                compact
                buttonColor={selected ? "#0B7A70" : undefined}
                textColor={selected ? "#fff" : "#111"}
                accessibilityLabel={`Sexe : ${option.label}`}
                accessibilityState={{ selected }}
                onPress={() =>
                  onFiltersChange({ ...filters, sex: option.value })
                }
                style={styles.option}
                contentStyle={styles.optionContent}
              >
                {option.label}
              </Button>
            );
          })}
        </View>
      </View>
      <View style={[styles.group, styles.clanFilter]}>
        <Text style={styles.label}>Clan</Text>
        <Menu
          visible={clanMenuVisible}
          onDismiss={() => setClanMenuVisible(false)}
          overlayAccessibilityLabel="Fermer la liste des clans"
          anchor={
            <Button
              mode="outlined"
              onPress={() => setClanMenuVisible(true)}
              accessibilityLabel={`Clan : ${filters.clan || "Tous les clans"}`}
              accessibilityState={{ expanded: clanMenuVisible }}
            >
              {filters.clan || "Tous les clans"}
            </Button>
          }
        >
          <ScrollView
            style={styles.clanList}
            keyboardShouldPersistTaps="handled"
          >
            <Menu.Item
              title="Tous les clans"
              onPress={() => selectClan("")}
              trailingIcon={!filters.clan ? "check" : undefined}
              accessibilityState={{ selected: !filters.clan }}
            />
            {clans.map((clan) => (
              <Menu.Item
                key={clan}
                title={clan}
                onPress={() => selectClan(clan)}
                trailingIcon={filters.clan === clan ? "check" : undefined}
                accessibilityState={{ selected: filters.clan === clan }}
              />
            ))}
          </ScrollView>
        </Menu>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  group: {
    gap: 8,
  },
  clanFilter: {
    alignItems: "flex-start",
  },
  label: {
    fontWeight: "600",
    color: "#111",
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    borderRadius: 8,
  },
  optionContent: { minHeight: 44 },
  clanList: {
    maxHeight: 240,
  },
  input: {
    backgroundColor: "#fff",
  },
});
