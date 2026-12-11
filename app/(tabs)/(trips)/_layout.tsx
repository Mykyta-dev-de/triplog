import { Stack } from "expo-router";

export default function TripsLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Поїздки",
        }}
      />

      <Stack.Screen
        name="trip/[id]"
        options={{
          title: "Подорож",
        }}
      />
    </Stack>
  );
}