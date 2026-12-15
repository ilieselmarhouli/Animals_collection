import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

type NotFoundMessageProps = {
  title: string;
  message: string;
};

export function NotFoundMessage({ title, message }: NotFoundMessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <Link href="/" replace style={styles.link}>
        Retour à l’accueil
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
    backgroundColor: "#f5f5f5",
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#111" },
  message: { textAlign: "center", color: "#444" },
  link: { padding: 12, fontWeight: "bold", color: "#0B7A70" },
});
