import { useState } from "react";

import {
    useLocalSearchParams,
    useRouter,
} from "expo-router";

import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useLiveQuery } from "drizzle-orm/expo-sqlite";

import {
    createMemory,
    getTripById,
} from "../src/db/queries";

import {
    getToday,
    isValidDate,
} from "../src/lib/dates";

export default function NewMemoryScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const tripId = Number(id);

  const validId =
    Number.isSafeInteger(tripId) && tripId > 0;

  const { data, updatedAt, error } = useLiveQuery(
    getTripById(validId ? tripId : -1),
    [tripId]
  );

  const trip = data[0];

  const [memoryText, setMemoryText] = useState("");
  const [date, setDate] = useState(getToday());

  function handleSave() {
    const cleanText = memoryText.trim();
    const cleanDate = date.trim();

    if (!validId || !trip) {
      Alert.alert(
        "Помилка",
        "Поїздку не знайдено."
      );
      return;
    }

    if (!cleanText) {
      Alert.alert(
        "Помилка",
        "Введіть текст спогаду."
      );
      return;
    }

    if (!isValidDate(cleanDate)) {
      Alert.alert(
        "Помилка",
        "Введіть коректну дату у форматі YYYY-MM-DD."
      );
      return;
    }

    try {
      createMemory({
        tripId,
        text: cleanText,
        date: cleanDate,
      });

      router.back();
    } catch {
      Alert.alert(
        "Помилка",
        "Не вдалося зберегти спогад."
      );
    }
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Помилка завантаження даних</Text>
      </View>
    );
  }

  if (validId && !updatedAt) {
    return (
      <View style={styles.center}>
        <Text>Завантаження...</Text>
      </View>
    );
  }

  if (!validId || !trip) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>
          Поїздку не знайдено
        </Text>

        <Pressable
          style={styles.saveButton}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.saveText}>
            До списку поїздок
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>
        Збережіть свої враження
      </Text>

      <Text style={styles.subtitle}>
        {trip.title}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Дата спогаду
        </Text>

        <TextInput
          style={styles.input}
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#94A3B8"
          maxLength={10}
          autoCorrect={false}
        />

        <Text style={styles.label}>
          Ваш спогад
        </Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          value={memoryText}
          onChangeText={setMemoryText}
          placeholder="Розкажіть про свою подорож..."
          placeholderTextColor="#94A3B8"
          multiline
          textAlignVertical="top"
        />

        <Pressable
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            Зберегти спогад
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>
            Скасувати
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: "#0D9488",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    elevation: 2,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
    color: "#0F172A",
    marginBottom: 18,
  },

  textArea: {
    minHeight: 160,
  },

  saveButton: {
    backgroundColor: "#0D9488",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  cancelButton: {
    padding: 16,
    alignItems: "center",
    marginTop: 6,
  },

  cancelText: {
    color: "#64748B",
    fontSize: 16,
  },
});