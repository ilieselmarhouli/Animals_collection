import { StyleSheet, View } from "react-native";
import { Button, HelperText, TextInput } from "react-native-paper";

import { FormState } from "@/models/form";

type ProfileEditFormProps = {
  pseudo: string;
  formState: FormState;
  onChangePseudo: (pseudo: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
};

export function ProfileEditForm({
  pseudo,
  formState,
  onChangePseudo,
  onCancel,
  onSubmit,
}: ProfileEditFormProps) {
  const submitting = formState.status === "submitting";

  return (
    <View style={styles.form}>
      <TextInput
        mode="outlined"
        label="Pseudo"
        value={pseudo}
        onChangeText={onChangePseudo}
        autoCapitalize="none"
        disabled={submitting}
      />

      <HelperText type="error" visible={formState.status === "error"}>
        {formState.status === "error" ? formState.message : ""}
      </HelperText>

      <Button mode="contained" onPress={onSubmit} loading={submitting}>
        Enregistrer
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
