import {
  ActivityIndicator,
  Button,
  HelperText,
  Text,
} from "react-native-paper";
import { StyleSheet, View } from "react-native";

type CharactersStatusProps =
  | { status: "loading" }
  | {
      status: "error";
      message: string;
      onRetry: () => void;
    };

export function CharactersStatus(props: CharactersStatusProps) {
  return (
    <View style={styles.container}>
      {props.status === "loading" ? (
        <>
          <ActivityIndicator size="large" />
          <Text>Chargement des personnages...</Text>
        </>
      ) : (
        <>
          <HelperText type="error" accessibilityRole="alert">
            {props.message}
          </HelperText>
          <Button mode="contained" onPress={props.onRetry}>
            Réessayer
          </Button>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
});
