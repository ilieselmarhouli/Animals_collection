import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

import { mainImageUrl, type CharacterDetail } from "@/models/character";

type CharacterDetailViewProps = {
  character: CharacterDetail;
};

export function CharacterDetailView({ character }: CharacterDetailViewProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = mainImageUrl(character);

  const rows = [
    { label: "Sexe", value: character.sex },
    { label: "Date de naissance", value: character.birthdate },
    { label: "Clan", value: character.clan },
    { label: "Affiliation", value: character.affiliation },
    { label: "Occupation", value: character.occupation },
    { label: "Première apparition", value: character.firstEpisode },
    { label: "Natures de chakra", value: character.natures },
    { label: "Techniques", value: character.jutsu },
  ].filter((row) => row.value);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {imageUrl && !imageFailed ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          accessibilityLabel={character.name}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text>Image indisponible</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.name}>{character.name}</Text>
        {rows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
        {rows.length === 0 && (
          <Text style={styles.label}>Aucune information supplémentaire.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f5f5f5" },
  content: {
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
    padding: 16,
    gap: 16,
  },
  image: { width: "100%", height: 320, resizeMode: "contain" },
  placeholder: {
    height: 320,
    borderRadius: 12,
    backgroundColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
  },
  card: { gap: 16, padding: 20, borderRadius: 12, backgroundColor: "#fff" },
  name: { fontSize: 26, fontWeight: "bold", color: "#111" },
  row: { gap: 2 },
  label: { fontSize: 14, color: "#555" },
  value: { fontSize: 17, color: "#111" },
});
