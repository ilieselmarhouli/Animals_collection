import Ionicons from "@expo/vector-icons/Ionicons";
import { useFavorites } from "@/hooks/use-favorites";
import type { Character } from "@/models/character";
import { useState } from "react";
import { Pressable, Image, StyleSheet, Text, View } from "react-native";

type CharacterCardProps = {
  character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [savingFavorite, setSavingFavorite] = useState(false);
  const characterId = String(character.id);
  const favorite = isFavorite(characterId);

  const toggle = async () => {
    if (savingFavorite) return;
    setSavingFavorite(true);
    try {
      await toggleFavorite(characterId);
    } catch {
    } finally {
      setSavingFavorite(false);
    }
  };

  const imageSrc = character.images?.[0] ?? "";
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

  const hasImage =
    imageSrc !== "" &&
    imageSrc !== "false" &&
    failedImageUrl !== imageSrc;

  return (
    <View style={styles.card}>
      {hasImage ? (
        <Image
          source={{ uri: imageSrc }}
          style={styles.image}
          accessibilityLabel={character.name}
          onError={() => setFailedImageUrl(imageSrc)}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text>Image indisponible</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.name}>{character.name}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${favorite ? "Retirer" : "Ajouter"} ${character.name} ${favorite ? "des" : "aux"} favoris`}
          accessibilityState={{ selected: favorite, disabled: savingFavorite, busy: savingFavorite }}
          disabled={savingFavorite}
          onPress={() => void toggle()}
          style={({ pressed }) => [styles.favoriteButton, { opacity: pressed || savingFavorite ? 0.5 : 1 }]}
        >
          <Ionicons name={favorite ? "star" : "star-outline"} size={28} color={favorite ? "#F4B400" : "#666"} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  image: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  favoriteButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
  },
  content: {
    padding: 16,
    gap: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  scientificName: {
    fontStyle: "italic",
    color: "#555",
  },
  placeholder: {
  height: 180,
  width: "100%",
  backgroundColor: "#eee",
  alignItems: "center",
  justifyContent: "center",
},
});