import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "@/hooks/use-auth";
import {
  authErrorMessage,
  deleteAccount,
  signOut,
} from "@/services/auth-service";

export default function AccountScreen() {
  const { user } = useAuth();

  async function handleDelete() {
    try {
      await deleteAccount();
    } catch (error) {
      const message = authErrorMessage(error);
      if (Platform.OS === "web") window.alert(message);
      else Alert.alert("Erreur", message);
    }
  }

  function confirmDelete() {
    const text = "En cliquant sur 'OK', votre compte sera supprimer. Continuer ?";

    if (Platform.OS === "web") {
      if (window.confirm(text)) void handleDelete();
      return;
    }

    Alert.alert("Supprimer le compte", text, [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: () => void handleDelete(),
      },
    ]);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.label}>Connecté en tant que</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <Pressable onPress={signOut} style={styles.button}>
        <Text style={styles.buttonLabel}>Se déconnecter</Text>
      </Pressable>
      <Pressable onPress={confirmDelete} style={styles.button}>
        <Text style={styles.buttonLabel}>Supprimer le compte</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, gap: 8 },
  label: { fontSize: 15, color: "#5A5F80" },
  email: { fontSize: 18, fontWeight: "700" },
  button: {
    marginTop: 16,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#C2410C",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonLabel: { color: "#C2410C", fontWeight: "700" },
});
