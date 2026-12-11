import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#0D9488",
      }}
    >
      <Tabs.Screen
        name="(trips)"
        options={{
          title: "Поїздки",
          headerShown: false,

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="airplane-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="checklist"
        options={{
          title: "Чекліст",

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="checkbox-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}