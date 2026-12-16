import { Button, HelperText, TextInput } from "react-native-paper";
import { useFavoriteNote } from "@/hooks/use-favorite-note";
import { MAX_FAVORITE_NOTE_LENGTH } from "@/models/favorite";
import { StyleSheet, View } from "react-native";

type FavoriteNoteProps = { characterId: string; characterName: string };

export function FavoriteNote({
  characterId,
  characterName,
}: FavoriteNoteProps) {
  const { note, setNote, changed, ready, saving, formStatus, save, cancel } =
    useFavoriteNote(characterId);

  return (
    <View style={styles.box}>
      <TextInput
        mode="outlined"
        label="Ma note"
        accessibilityLabel={`Ma note sur ${characterName}`}
        value={note}
        onChangeText={setNote}
        disabled={!ready || saving}
        placeholder="Pourquoi ce personnage vous plaît…"
        multiline
        maxLength={MAX_FAVORITE_NOTE_LENGTH}
        style={styles.input}
      />
      <HelperText type="info" style={styles.counter}>
        {note.length} / {MAX_FAVORITE_NOTE_LENGTH}
      </HelperText>
      <Button
        mode="contained"
        loading={saving}
        disabled={!ready || saving || !changed}
        onPress={() => void save()}
      >
        Enregistrer la note
      </Button>
      {changed && (
        <Button mode="text" disabled={saving} onPress={cancel}>
          Annuler
        </Button>
      )}
      {formStatus === "success" && (
        <HelperText type="info" accessibilityLiveRegion="polite">
          Note enregistrée.
        </HelperText>
      )}
      {formStatus === "error" && (
        <HelperText type="error" accessibilityRole="alert">
          Impossible d’enregistrer la note. Réessayez.
        </HelperText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 8,
    padding: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  input: {
    minHeight: 100,
    backgroundColor: "#fff",
  },
  counter: { textAlign: "right", color: "#555" },
});
