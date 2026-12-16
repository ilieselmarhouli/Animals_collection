import { ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Snackbar, Text } from "react-native-paper";

import { DeleteAccountForm } from "@/components/delete-account-form";
import { ProfileEditForm } from "@/components/profile-edit-form";
import { useDeleteAccount } from "@/hooks/use-delete-account";
import { useEditProfileForm } from "@/hooks/use-edit-profile-form";
import { useProfile } from "@/hooks/use-profile";
import { signOut } from "@/services/auth-service";

export default function AccountScreen() {
  const profileState = useProfile();
  const profile =
    profileState.status === "success" ? profileState.profile : null;
  const form = useEditProfileForm(profile);
  const deletion = useDeleteAccount();

  if (profileState.status === "loading") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
      </View>
    );
  }

  if (profileState.status === "error" || !profile) {
    return (
      <View style={styles.centered}>
        <Text>
          {profileState.status === "error"
            ? profileState.message
            : "Profil introuvable."}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text variant="headlineMedium" style={styles.title}>
            Mon profil
          </Text>

          {form.editing ? (
            <ProfileEditForm
              pseudo={form.pseudo}
              formState={form.formState}
              onChangePseudo={form.setPseudo}
              onCancel={form.cancel}
              onSubmit={form.submit}
            />
          ) : (
            <>
              <View style={styles.row}>
                <Text style={styles.label}>Pseudo</Text>
                <Text style={styles.value}>{profile.pseudo}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text style={styles.label}>E-mail</Text>
                <Text style={styles.value}>{profile.email}</Text>
              </View>

              <Button mode="contained" onPress={form.startEditing}>
                Modifier le profil
              </Button>
            </>
          )}
        </View>

        <View style={styles.card}>
          <Button mode="outlined" onPress={() => void signOut()}>
            Se déconnecter
          </Button>
          {deletion.confirming ? (
            <DeleteAccountForm
              password={deletion.password}
              formState={deletion.formState}
              onChangePassword={deletion.setPassword}
              onCancel={deletion.cancel}
              onSubmit={() => void deletion.submit()}
            />
          ) : (
            <Button mode="text" textColor="#C2410C" onPress={deletion.start}>
              Supprimer le compte
            </Button>
          )}
        </View>
      </ScrollView>

      <Snackbar
        visible={form.formState.status === "success"}
        onDismiss={form.clearSuccess}
        duration={2500}
      >
        Profil mis à jour
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F2F3F9" },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  content: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    padding: 24,
    gap: 16,
  },
  card: {
    gap: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#fff",
  },
  title: { fontWeight: "800" },
  row: { gap: 2 },
  label: { fontSize: 14, color: "#5A5F80" },
  value: { fontSize: 17 },
  divider: { height: 1, backgroundColor: "#E4E6F0" },
});
