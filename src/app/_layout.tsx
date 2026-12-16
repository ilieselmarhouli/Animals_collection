import { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { MD3LightTheme, PaperProvider } from "react-native-paper";

import { FavoritesProvider } from "@/context/favorites-context";
import { AuthProvider } from "@/context/auth-context";
import { useAuth } from "@/hooks/use-auth";

// Garde le splash affiché tant que Firebase n'a pas restauré la session
SplashScreen.preventAutoHideAsync();

// Garde les onglets sous un détail ouvert par son URL : la flèche de retour reste
export const unstable_settings = { anchor: "(tabs)" };

const theme = {
  ...MD3LightTheme,
  colors: { ...MD3LightTheme.colors, primary: "#000000" },
};

function RootNavigator() {
  const { isAuthenticated, initializing } = useAuth();

  useEffect(() => {
    if (!initializing) SplashScreen.hideAsync();
  }, [initializing]);

  if (initializing) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/register" />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" options={{ title: "compte" }} />
        <Stack.Screen
          name="characters/[id]"
          options={{
            headerShown: true,
            headerTransparent: false,
            title: "Personnage",
            headerBackTitle: "Retour",
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <FavoritesProvider>
          <RootNavigator />
        </FavoritesProvider>
      </AuthProvider>
    </PaperProvider>
  );
}
