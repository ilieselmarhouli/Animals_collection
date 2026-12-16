import { Button, HelperText, Text, TextInput } from "react-native-paper";
import {
  CHARACTER_FIELD_LIMITS,
  type CharacterFields,
} from "@/models/character";
import { StyleSheet, View } from "react-native";

const sexOptions = [
  { label: "Non renseigné", value: "" },
  { label: "Masculin", value: "Male" },
  { label: "Féminin", value: "Female" },
] as const;

const textFields: {
  key: Exclude<keyof CharacterFields, "sex">;
  label: string;
  placeholder: string;
  multiline?: boolean;
}[] = [
  {
    key: "birthdate",
    label: "Date de naissance",
    placeholder: "Ex. 10 octobre",
  },
  { key: "clan", label: "Clan", placeholder: "Ex. Uchiha, Uzumaki" },
  { key: "affiliation", label: "Affiliation", placeholder: "Ex. Konohagakure" },
  { key: "occupation", label: "Occupation", placeholder: "Ex. Hokage" },
  {
    key: "firstEpisode",
    label: "Première apparition",
    placeholder: "Ex. Naruto, épisode 1",
  },
  { key: "natures", label: "Natures de chakra", placeholder: "Ex. Feu, Vent" },
  {
    key: "jutsu",
    label: "Techniques",
    placeholder: "Ex. Rasengan, Multiclonage",
    multiline: true,
  },
];

type CharacterFieldsFormProps = {
  values: CharacterFields;
  onChange: (values: CharacterFields) => void;
  disabled?: boolean;
};

export function CharacterFieldsForm({
  values,
  onChange,
  disabled = false,
}: CharacterFieldsFormProps) {
  return (
    <View style={styles.fields}>
      <HelperText type="info">
        Informations complémentaires (facultatives)
      </HelperText>
      <View style={styles.field}>
        <Text style={styles.label}>Sexe</Text>
        <View style={styles.options}>
          {sexOptions.map((option) => (
            <Button
              key={option.value}
              mode={values.sex === option.value ? "contained" : "outlined"}
              compact
              buttonColor={values.sex === option.value ? "#0B7A70" : undefined}
              textColor={values.sex === option.value ? "#fff" : "#111"}
              accessibilityLabel={`Sexe : ${option.label}`}
              accessibilityState={{
                selected: values.sex === option.value,
                disabled,
              }}
              disabled={disabled}
              onPress={() => onChange({ ...values, sex: option.value })}
              contentStyle={styles.optionContent}
              style={styles.option}
            >
              {option.label}
            </Button>
          ))}
        </View>
      </View>
      {textFields.map((field) => (
        <View key={field.key} style={styles.field}>
          <TextInput
            mode="outlined"
            label={field.label}
            accessibilityLabel={field.label}
            placeholder={field.placeholder}
            value={values[field.key]}
            onChangeText={(value) =>
              onChange({ ...values, [field.key]: value })
            }
            maxLength={CHARACTER_FIELD_LIMITS[field.key]}
            disabled={disabled}
            multiline={field.multiline}
            contentStyle={field.multiline ? styles.multilineContent : undefined}
            style={[styles.input, field.multiline && styles.multiline]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fields: { gap: 16 },
  field: { gap: 8 },
  label: { fontWeight: "600", color: "#111" },
  input: {
    backgroundColor: "#fff",
  },
  multiline: { minHeight: 100 },
  multilineContent: { textAlignVertical: "top" },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  option: {
    borderRadius: 8,
  },
  optionContent: { minHeight: 44 },
});
