import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { StyleSheet, View } from "react-native";
import {
  MAX_CHARACTER_NAME_LENGTH,
  MAX_IMAGE_URL_LENGTH,
  type CharacterDetail,
} from "@/models/character";
import { CharacterFieldsForm } from "@/components/character-fields-form";
import { useManageCharacter } from "@/hooks/use-manage-character";

export function ManageCharacter({ character }: { character: CharacterDetail }) {
  const {
    editing,
    confirmDelete,
    name,
    setName,
    imageUrl,
    setImageUrl,
    fields,
    setFields,
    busy,
    error,
    startEditing,
    cancelEditing,
    requestDelete,
    cancelDelete,
    save,
    remove,
  } = useManageCharacter(character);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{character.name}</Text>
      {editing ? (
        <>
          <TextInput
            mode="outlined"
            label="Nom du personnage"
            accessibilityLabel="Nom du personnage"
            value={name}
            onChangeText={setName}
            maxLength={MAX_CHARACTER_NAME_LENGTH}
            disabled={busy}
            style={styles.input}
          />
          <HelperText type="info">
            Ajoutez l’URL de l’image (lien HTTPS public).
          </HelperText>
          <TextInput
            mode="outlined"
            label="URL de l’image"
            accessibilityLabel="URL de l’image"
            value={imageUrl}
            onChangeText={setImageUrl}
            maxLength={MAX_IMAGE_URL_LENGTH}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            disabled={busy}
            style={styles.input}
          />
          <CharacterFieldsForm
            values={fields}
            onChange={setFields}
            disabled={busy}
          />
          <Button
            mode="contained"
            style={styles.button}
            loading={busy}
            disabled={busy}
            onPress={() => void save()}
          >
            Enregistrer
          </Button>
          <Button
            mode="text"
            style={styles.button}
            disabled={busy}
            onPress={cancelEditing}
          >
            Annuler
          </Button>
        </>
      ) : (
        <Button
          mode="outlined"
          style={styles.button}
          disabled={busy}
          onPress={startEditing}
        >
          Modifier
        </Button>
      )}
      {confirmDelete ? (
        <>
          <Text>Supprimer ce personnage de votre compte ?</Text>
          <Button
            mode="contained"
            style={styles.button}
            buttonColor="#b91c1c"
            loading={busy}
            disabled={busy}
            onPress={() => void remove()}
          >
            Confirmer la suppression
          </Button>
          <Button
            mode="text"
            style={styles.button}
            disabled={busy}
            onPress={cancelDelete}
          >
            Annuler
          </Button>
        </>
      ) : (
        <Button
          mode="outlined"
          style={styles.button}
          textColor="#b91c1c"
          disabled={busy || editing}
          onPress={requestDelete}
        >
          Supprimer
        </Button>
      )}
      <HelperText type="error" visible={error !== ""} accessibilityRole="alert">
        {error}
      </HelperText>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 16,
    gap: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  button: {
    width: "100%",
    maxWidth: 332,
    alignSelf: "center",
  },
  input: {
    backgroundColor: "#fff",
  },
});
