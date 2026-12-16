import { StyleSheet, View } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";

import { FormState } from "@/models/form";

type DeleteAccountFormProps = {
  password: string;
  formState: FormState;
  onChangePassword: (password: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
};

export function DeleteAccountForm({
  password,
  formState,
  onChangePassword,
  onCancel,
  onSubmit,
}: DeleteAccountFormProps) {
  const submitting = formState.status === "submitting";

  return (
    <View style={styles.form}>
      <Text>
        Votre compte, votre profil, vos favoris et vos personnages seront
        définitivement supprimés. Saisissez votre mot de passe pour confirmer.
      </Text>

      <TextInput
        mode="outlined"
        label="Mot de passe"
        value={password}
        onChangeText={onChangePassword}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        disabled={submitting}
      />

      <HelperText type="error" visible={formState.status === "error"}>
        {formState.status === "error" ? formState.message : ""}
      </HelperText>

      <Button
        mode="contained"
        buttonColor="#C2410C"
        onPress={onSubmit}
        loading={submitting}
        disabled={submitting}
      >
        Supprimer définitivement
      </Button>
      <Button mode="text" onPress={onCancel} disabled={submitting}>
        Annuler
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 12 },
});
