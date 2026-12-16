import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { useCreateCharacter } from "@/hooks/use-create-character";
import {
  MAX_CHARACTER_NAME_LENGTH,
  MAX_IMAGE_URL_LENGTH,
} from "@/models/character";
import { CharacterFieldsForm } from "@/components/character-fields-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function CreateCharacterScreen() {
  const {
    name,
    setName,
    imageUrl,
    setImageUrl,
    fields,
    setFields,
    saving,
    message,
    hasError,
    submit,
  } = useCreateCharacter();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Créer un personnage</Text>
        <Text>Ce personnage sera visible uniquement dans votre compte.</Text>
        <TextInput
          mode="outlined"
          label="Nom du personnage"
          accessibilityLabel="Nom du personnage"
          placeholder="Nom du personnage"
          value={name}
          onChangeText={setName}
          maxLength={MAX_CHARACTER_NAME_LENGTH}
          disabled={saving}
          style={styles.input}
        />
        <HelperText type="info">
          Ajoutez l’URL de l’image : un lien HTTPS public.
        </HelperText>
        <TextInput
          mode="outlined"
          label="URL de l’image"
          accessibilityLabel="URL HTTPS de l’image"
          placeholder="https://…"
          value={imageUrl}
          onChangeText={setImageUrl}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          maxLength={MAX_IMAGE_URL_LENGTH}
          disabled={saving}
          style={styles.input}
        />
        <CharacterFieldsForm
          values={fields}
          onChange={setFields}
          disabled={saving}
        />
        <Button
          mode="contained"
          style={styles.button}
          loading={saving}
          disabled={saving}
          onPress={() => void submit()}
        >
          Créer le personnage
        </Button>
        {message !== "" && (
          <HelperText
            type={hasError ? "error" : "info"}
            accessibilityLiveRegion="polite"
          >
            {message}
          </HelperText>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  form: {
    padding: 24,
    gap: 16,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  title: { fontSize: 26, fontWeight: "bold" },
  button: {
    width: "100%",
    maxWidth: 332,
    alignSelf: "center",
  },
  input: {
    backgroundColor: "#fff",
  },
});
