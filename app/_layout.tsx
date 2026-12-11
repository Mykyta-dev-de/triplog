import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";

import migrations from "../drizzle/migrations";
import { db } from "../src/db";

import { seedDatabase } from "../src/db/seed";
import { useSettingsStore } from "../src/store/settings";

SplashScreen.preventAutoHideAsync().catch(console.error);

export default function RootLayout() {
  const { success, error } = useMigrations(
    db,
    migrations
  );

  const hydrated = useSettingsStore(
    (state) => state.hydrated
  );

  const [seeded, setSeeded] = useState(false);

  const [seedError, setSeedError] =
    useState<string | null>(null);

  useEffect(() => {
    if (success) {
      seedDatabase()
        .then(() => setSeeded(true))
        .catch((err: unknown) => {
          setSeedError(String(err));
        });
    }
  }, [success]);

  const ready = success && hydrated && seeded;


  useEffect(() => {
    if (ready || error || seedError) {
      SplashScreen.hideAsync().catch(console.error);
    }
  }, [ready, error, seedError]);

  if (error || seedError) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          Помилка бази даних
        </Text>

        <Text>
          {error?.message ?? seedError}
        </Text>
      </View>
    );
  }

  if (!ready) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="new-trip"
        options={{
          presentation: "modal",
          title: "Нова поїздка",
        }}
      />

      <Stack.Screen
        name="new-memory"
        options={{
          presentation: "modal",
          title: "Новий спогад",
        }}
      />

      <Stack.Screen
        name="+not-found"
        options={{
          title: "Сторінку не знайдено",
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  error: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red",
    marginBottom: 10,
  },
});