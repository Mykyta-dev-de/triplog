import { useRouter } from "expo-router";

import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Ionicons
        name="compass-outline"
        size={90}
        color="#0D9488"
      />

      <Text style={styles.code}>
        404
      </Text>

      <Text style={styles.title}>
        Сторінку не знайдено
      </Text>

      <Text style={styles.description}>
        Схоже, ви трохи збилися з маршруту.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.buttonText}>
          Повернутися до поїздок
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  code: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#0D9488",
    marginTop: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
    marginTop: 8,
  },

  description: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 24,
  },

  button: {
    backgroundColor: "#0D9488",
    paddingHorizontal: 24,
    paddingVertical: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});