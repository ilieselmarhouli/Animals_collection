import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import type { Character } from "@/models/character";
import { deleteCustomCharacter, updateCustomCharacter } from "@/services/custom-characters-service";

export function ManageCharacter({ character }: { character: Character }) {
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [name, setName] = useState(character.name);
  const [imageUrl, setImageUrl] = useState(character.images[0] ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const perform = async (remove: boolean) => {
    if (busy) return;
    setBusy(true); setError("");
    try {
      if (remove) await deleteCustomCharacter(String(character.id));
      else await updateCustomCharacter(String(character.id), name, imageUrl);
      setEditing(false);
    } catch { setError("Impossible de sauvegarder. Vérifiez le nom, le lien HTTPS et vos permissions."); }
    finally { setBusy(false); }
  };
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{character.name}</Text>
      {editing ? <>
        <TextInput accessibilityLabel="Nom du personnage" value={name} onChangeText={setName} maxLength={100} editable={!busy} style={styles.input} />
        <Text>Ajoutez l’URL de l’image (lien HTTPS public).</Text>
        <TextInput accessibilityLabel="URL de l’image" value={imageUrl} onChangeText={setImageUrl} maxLength={2000} autoCapitalize="none" autoCorrect={false} keyboardType="url" editable={!busy} style={styles.input} />
        <Button title="Enregistrer" disabled={busy} onPress={() => void perform(false)} />
        <Button title="Annuler" disabled={busy} onPress={() => setEditing(false)} />
      </> : <Button title="Modifier" disabled={busy} onPress={() => { setName(character.name); setImageUrl(character.images[0] ?? ""); setEditing(true); setConfirmDelete(false); setError(""); }} />}
      {confirmDelete ? <>
        <Text>Supprimer ce personnage pour tous les utilisateurs ?</Text>
        <Button title="Confirmer la suppression" color="#b91c1c" disabled={busy} onPress={() => void perform(true)} />
        <Button title="Annuler" disabled={busy} onPress={() => setConfirmDelete(false)} />
      </> : <Button title="Supprimer" color="#b91c1c" disabled={busy || editing} onPress={() => setConfirmDelete(true)} />}
      {error !== "" && <Text accessibilityRole="alert">{error}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 16, marginBottom: 16, gap: 12, borderRadius: 12, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold" },
  input: { padding: 12, borderWidth: 1, borderColor: "#aaa", borderRadius: 8, color: "#111" },
});