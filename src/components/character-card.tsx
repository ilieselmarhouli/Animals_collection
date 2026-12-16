import { Text } from "react-native-paper";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFavorites } from "@/hooks/use-favorites";
import { mainImageUrl, type Character } from "@/models/character";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

type CharacterCardProps = {
  character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
  const router = useRouter();
  const { isFavorite, toggleFavorite, status } = useFavorites();
  const [savingFavorite, setSavingFavorite] = useState(false);
  const characterId = String(character.id);
  const favorite = isFavorite(characterId);

  const toggle = async () => {
    if (savingFavorite || status !== "success") return;
    setSavingFavorite(true);
    try {
      await toggleFavorite(characterId);
    } catch {
    } finally {
      setSavingFavorite(false);
    }
  };

  const imageSrc = mainImageUrl(character);
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

  const hasImage = imageSrc !== null && failedImageUrl !== imageSrc;

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Voir le détail de ${character.name}`}
        onPress={() =>
          router.push({
            pathname: "/characters/[id]",
            params: { id: characterId },
          })
        }
        style={({ pressed }) => pressed && styles.pressed}
      >
        {hasImage ? (
          <Image
            source={{ uri: imageSrc }}
            style={styles.image}
            contentFit="cover"
            transition={150}
            accessibilityLabel={character.name}
            onError={() => setFailedImageUrl(imageSrc)}
          />
        ) : (
          <View style={styles.placeholder}>
            <Text>Image indisponible</Text>
          </View>
        )}
        <Text style={styles.name}>{character.name}</Text>
      </Pressable>

      <View style={styles.content}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${favorite ? "Retirer" : "Ajouter"} ${character.name} ${favorite ? "des" : "aux"} favoris`}
          accessibilityState={{
            selected: favorite,
            disabled: savingFavorite || status !== "success",
            busy: savingFavorite,
          }}
          disabled={savingFavorite || status !== "success"}
          onPress={() => void toggle()}
          style={({ pressed }) => [
            styles.favoriteButton,
            { opacity: pressed || savingFavorite ? 0.5 : 1 },
          ]}
        >
          <Ionicons
            name={favorite ? "star" : "star-outline"}
            size={28}
            color={favorite ? "#F4B400" : "#666"}
          />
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
  },
  favoriteButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  pressed: {
    opacity: 0.6,
  },
  name: {
    padding: 16,
    paddingBottom: 8,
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
