import { useLayoutEffect, useState } from "react";

import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import {
    useLocalSearchParams,
    useNavigation,
    useRouter,
} from "expo-router";

import Ionicons from "@expo/vector-icons/Ionicons";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";

import {
    createChecklistItem,
    getChecklist,
    getMemories,
    getTripById,
    toggleChecklistItem,
} from "../../../../src/db/queries";

import {
    formatDate,
    getTripDays,
} from "../../../../src/lib/dates";

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const tripId = Number(id);

  const validId =
    Number.isSafeInteger(tripId) && tripId > 0;

  const router = useRouter();
  const navigation = useNavigation();

  const [newItem, setNewItem] = useState("");

  const { data: tripData, updatedAt, error: tripError } =
    useLiveQuery(
      getTripById(validId ? tripId : -1),
      [tripId]
    );

  const { data: memories, error: memoriesError } =
    useLiveQuery(
      getMemories(validId ? tripId : -1),
      [tripId]
    );

  const { data: checklist, error: checklistError } =
    useLiveQuery(
      getChecklist(validId ? tripId : -1),
      [tripId]
    );

  const trip = tripData[0];

  useLayoutEffect(() => {
    navigation.setOptions({
      title: trip?.title ?? "Подорож",

      headerRight: () =>
        trip ? (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/new-memory",
                params: {
                  id: String(tripId),
                },
              })
            }
          >
            <Ionicons
              name="add-circle-outline"
              size={28}
              color="#0D9488"
            />
          </Pressable>
        ) : null,
    });
  }, [navigation, router, trip, tripId]);

  function addChecklistItem() {
    const title = newItem.trim();

    if (!title || !trip) {
      return;
    }

    try {
      createChecklistItem({
        tripId,
        title,
        done: false,
      });

      setNewItem("");
    } catch {
      Alert.alert(
        "Помилка",
        "Не вдалося додати пункт."
      );
    }
  }

  function changeChecklistItem(
    itemId: number,
    done: boolean
  ) {
    try {
      toggleChecklistItem(itemId, !done);
    } catch {
      Alert.alert(
        "Помилка",
        "Не вдалося оновити пункт."
      );
    }
  }

  if (tripError || memoriesError || checklistError) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          Помилка завантаження даних
        </Text>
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
        <Ionicons
          name="alert-circle-outline"
          size={64}
          color="#64748B"
        />

        <Text style={styles.error}>
          Поїздку не знайдено
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.buttonText}>
            До списку поїздок
          </Text>
        </Pressable>
      </View>
    );
  }

  const completed = checklist.filter(
    (item) => item.done
  ).length;

  const progress =
    checklist.length === 0
      ? 0
      : completed / checklist.length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* TRIP INFORMATION */}

      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons
            name="location-outline"
            size={26}
            color="#0D9488"
          />

          <Text style={styles.destination}>
            {trip.destination}
          </Text>
        </View>

        <Text style={styles.date}>
          {formatDate(trip.startDate)}
          {" — "}
          {formatDate(trip.endDate)}
        </Text>

        <Text style={styles.days}>
          Тривалість:{" "}
          {getTripDays(
            trip.startDate,
            trip.endDate
          )}{" "}
          дн.
        </Text>
      </View>

      {/* MEMORIES */}

      <Text style={styles.sectionTitle}>
        Спогади
      </Text>

      {memories.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.empty}>
            Поки що немає спогадів.
          </Text>
        </View>
      ) : (
        memories.map((memory) => (
          <View
            key={memory.id}
            style={styles.card}
          >
            <Text style={styles.memoryDate}>
              {formatDate(memory.date)}
            </Text>

            <Text style={styles.memoryText}>
              {memory.text}
            </Text>
          </View>
        ))
      )}

      {/* CHECKLIST */}

      <Text style={styles.sectionTitle}>
        Чекліст
      </Text>

      <View style={styles.card}>
        <Text style={styles.progressLabel}>
          Виконано: {completed} / {checklist.length}
        </Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress * 100}%`,
              },
            ]}
          />
        </View>

        {checklist.map((item) => (
          <Pressable
            key={item.id}
            style={styles.checklistRow}
            onPress={() =>
              changeChecklistItem(
                item.id,
                item.done
              )
            }
          >
            <Ionicons
              name={
                item.done
                  ? "checkbox"
                  : "square-outline"
              }
              size={25}
              color="#0D9488"
            />

            <Text
              style={[
                styles.checklistText,
                item.done && styles.completedText,
              ]}
            >
              {item.title}
            </Text>
          </Pressable>
        ))}

        {checklist.length === 0 && (
          <Text style={styles.empty}>
            Чекліст порожній.
          </Text>
        )}

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Новий пункт"
            placeholderTextColor="#94A3B8"
            value={newItem}
            onChangeText={setNewItem}
            onSubmitEditing={addChecklistItem}
          />

          <Pressable
            style={styles.addButton}
            onPress={addChecklistItem}
          >
            <Ionicons
              name="add"
              size={26}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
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

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  destination: {
    flex: 1,
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
  },

  date: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 12,
  },

  days: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0D9488",
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 16,
    marginBottom: 12,
  },

  memoryDate: {
    color: "#0D9488",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },

  memoryText: {
    color: "#334155",
    fontSize: 16,
    lineHeight: 23,
  },

  empty: {
    color: "#64748B",
    fontSize: 15,
    paddingVertical: 8,
  },

  progressLabel: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 10,
  },

  progressTrack: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 16,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#0D9488",
    borderRadius: 10,
  },

  checklistRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  checklistText: {
    flex: 1,
    fontSize: 16,
    color: "#334155",
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 16,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: "#0F172A",
  },

  addButton: {
    backgroundColor: "#0D9488",
    padding: 12,
    borderRadius: 10,
  },

  button: {
    backgroundColor: "#0D9488",
    padding: 14,
    borderRadius: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  error: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#334155",
    textAlign: "center",
  },
});