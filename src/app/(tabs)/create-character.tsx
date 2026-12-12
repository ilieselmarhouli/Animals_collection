import { useCreateCharacter } from "@/hooks/use-create-character";
import { Button, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput } from "react-native";

export default function CreateCharacterScreen() {
  const { name, setName, imageUrl, setImageUrl, saving, message, submit } = useCreateCharacter();
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Créer un personnage</Text>
        <Text>Votre personnage sera visible par tous les utilisateurs connectés.</Text>
        <TextInput accessibilityLabel="Nom du personnage" placeholder="Nom du personnage" value={name} onChangeText={setName} maxLength={100} editable={!saving} style={styles.input} />
        <Text>Ajoutez l'URL de l'image : un lien HTTPS public.</Text>
        <TextInput accessibilityLabel="URL HTTPS de l’image" placeholder="https://…" value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" autoCorrect={false} keyboardType="url" maxLength={2000} editable={!saving} style={styles.input} />
        <Button title={saving ? "Création…" : "Créer le personnage"} disabled={saving} onPress={() => void submit()} />
        {message !== "" && <Text accessibilityLiveRegion="polite">{message}</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  form: { padding: 24, gap: 16, width: "100%", maxWidth: 600, alignSelf: "center" },
  title: { fontSize: 26, fontWeight: "bold" },
  input: { borderWidth: 1, borderColor: "#aaa", borderRadius: 8, padding: 12, backgroundColor: "#fff", color: "#111" },
});