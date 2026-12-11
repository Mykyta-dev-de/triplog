import { useRouter } from "expo-router";
import { useState } from "react";

import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { createTrip } from "../src/db/queries";

import {
    getToday,
    getTripDays,
    isValidDate,
} from "../src/lib/dates";

export default function NewTripScreen() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState(getToday());
  const [endDate, setEndDate] = useState(getToday());

  function handleSave() {
    const cleanTitle = title.trim();
    const cleanDestination = destination.trim();
    const cleanStart = startDate.trim();
    const cleanEnd = endDate.trim();

    if (!cleanTitle || !cleanDestination) {
      Alert.alert(
        "Помилка",
        "Заповніть назву та напрямок поїздки."
      );
      return;
    }

    if (
      !isValidDate(cleanStart) ||
      !isValidDate(cleanEnd)
    ) {
      Alert.alert(
        "Помилка",
        "Введіть коректні дати у форматі YYYY-MM-DD."
      );
      return;
    }

    if (cleanEnd < cleanStart) {
      Alert.alert(
        "Помилка",
        "Дата завершення не може бути раніше дати початку."
      );
      return;
    }

    try {
      createTrip({
        title: cleanTitle,
        destination: cleanDestination,
        startDate: cleanStart,
        endDate: cleanEnd,
      });

      router.back();
    } catch {
      Alert.alert(
        "Помилка",
        "Не вдалося зберегти поїздку."
      );
    }
  }

  const days = getTripDays(startDate, endDate);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>
        Плануйте нову подорож
      </Text>

      <Text style={styles.subtitle}>
        Заповніть інформацію про майбутню поїздку.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Назва поїздки
        </Text>

        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Наприклад, Подорож до Парижа"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>
          Напрямок
        </Text>

        <TextInput
          style={styles.input}
          value={destination}
          onChangeText={setDestination}
          placeholder="Париж, Франція"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>
          Дата початку
        </Text>

        <TextInput
          style={styles.input}
          value={startDate}
          onChangeText={setStartDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#94A3B8"
          autoCorrect={false}
          maxLength={10}
        />

        <Text style={styles.label}>
          Дата завершення
        </Text>

        <TextInput
          style={styles.input}
          value={endDate}
          onChangeText={setEndDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#94A3B8"
          autoCorrect={false}
          maxLength={10}
        />

        <Text style={styles.hint}>
          Формат дати: YYYY-MM-DD
        </Text>

        {days > 0 && (
          <Text style={styles.duration}>
            Тривалість поїздки: {days} дн.
          </Text>
        )}

        <Pressable
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            Зберегти поїздку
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

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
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

  hint: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 12,
  },

  duration: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0D9488",
    marginBottom: 18,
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