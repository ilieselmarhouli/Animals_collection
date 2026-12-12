import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router/js-tabs";
const ACTIVE = "#0B7A70";
const INACTIVE = "#8C90B4";
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Personnages",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="book"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favoris",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="heart-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="create-character"
        options={{
          title: "Créer",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="add-circle-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="my-characters"
        options={{
          title: "Mes personnages",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="create-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
    </Tabs>
  );

}
