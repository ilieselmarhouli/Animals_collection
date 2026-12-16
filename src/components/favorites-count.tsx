import { useFavorites } from "@/hooks/use-favorites";
import { StyleSheet } from "react-native";
import { Text } from "react-native-paper";

export function FavoritesCount() {
  const { favorites, status } = useFavorites();
  const count = favorites.length;
  const label =
    status === "loading"
      ? "Chargement des favoris…"
      : status === "error"
        ? "Favoris indisponibles"
        : `★ ${count} favori${count !== 1 ? "s" : ""}`;

  return (
    <Text
      variant="labelLarge"
      accessibilityLiveRegion="polite"
      style={styles.badge}
    >
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#E3F2EF",
    color: "#0B7A70",
    flexShrink: 1,
  },
});
