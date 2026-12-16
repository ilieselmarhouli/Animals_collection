import { Text } from "react-native-paper";
import { ManageCharacter } from "@/components/manage-character";
import { useCustomCharacters } from "@/hooks/use-custom-characters";
import { FlatList, StyleSheet, View } from "react-native";

export default function MyCharactersScreen() {
  const { characters, error } = useCustomCharacters();
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Mes personnages ajoutés</Text>
      {error ? (
        <Text>Impossible de charger vos personnages.</Text>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ManageCharacter character={item} />}
          ListEmptyComponent={
            <Text>Vous n’avez pas encore ajouté de personnage.</Text>
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
    backgroundColor: "#f5f5f5",
  },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 16 },
});
