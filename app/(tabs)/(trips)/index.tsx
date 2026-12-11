import { useLayoutEffect } from "react";
import {
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useNavigation, useRouter } from "expo-router";

import {
    deleteTrip,
    getTrips,
} from "../../../src/db/queries";

import type { Trip } from "../../../src/db/schema";

import {
    formatDate,
    getToday,
    getTripDays,
} from "../../../src/lib/dates";

import { useSettingsStore } from "../../../src/store/settings";

export default function TripsScreen() {
  const router = useRouter();
  const navigation = useNavigation();

  const sortOrder = useSettingsStore(
    (state) => state.sortOrder
  );

  const toggleSortOrder = useSettingsStore(
    (state) => state.toggleSortOrder
  );

  const { data: trips, error } = useLiveQuery(
    getTrips(sortOrder === "upcoming"),
    [sortOrder]
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerButtons}>
          <Pressable onPress={toggleSortOrder}>
            <Ionicons
              name={
                sortOrder === "upcoming"
                  ? "arrow-up-outline"
                  : "arrow-down-outline"
              }
              size={24}
              color="#0D9488"
            />
          </Pressable>

          <Pressable
            onPress={() => router.push("/new-trip")}
          >
            <Ionicons
              name="add-circle-outline"
              size={28}
              color="#0D9488"
            />
          </Pressable>
        </View>
      ),
    });
  }, [navigation, router, sortOrder, toggleSortOrder]);

  function confirmDelete(trip: Trip) {
    Alert.alert(
      "Видалити поїздку?",
      `Поїздку "${trip.title}" та всі її спогади і пункти чекліста буде видалено.`,
      [
        {
          text: "Скасувати",
          style: "cancel",
        },
        {
          text: "Видалити",
          style: "destructive",
          onPress: () => {
            try {
              deleteTrip(trip.id);
            } catch {
              Alert.alert(
                "Помилка",
                "Не вдалося видалити поїздку."
              );
            }
          },
        },
      ]
    );
  }

  function renderTrip({ item }: { item: Trip }) {
    const days = getTripDays(
      item.startDate,
      item.endDate
    );

    const today = getToday();

    const isPast = item.endDate < today;
    const isCurrent =
      item.startDate <= today && !isPast;

    return (
      <Pressable
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "/trip/[id]",
            params: {
              id: String(item.id),
            },
          })
        }
        onLongPress={() => confirmDelete(item)}
      >
        <View style={styles.cardHeader}>
          <Ionicons
            name="airplane-outline"
            size={24}
            color="#0D9488"
          />

          <Text style={styles.title}>
            {item.title}
          </Text>
        </View>

        <Text style={styles.destination}>
          {item.destination}
        </Text>

        <Text style={styles.date}>
          {formatDate(item.startDate)}
          {" — "}
          {formatDate(item.endDate)}
        </Text>

        <View style={styles.cardFooter}>
          <Text style={styles.days}>
            {days} дн.
          </Text>

          <Text
            style={[
              styles.status,
              isPast && styles.pastStatus,
            ]}
          >
            {isPast
              ? "Завершена"
              : isCurrent
                ? "Триває"
                : "Майбутня"}
          </Text>
        </View>
      </Pressable>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>Помилка завантаження поїздок</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sortLabel}>
        {sortOrder === "upcoming"
          ? "Спершу майбутні"
          : "Спершу минулі"}
      </Text>

      <FlatList
        data={trips}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderTrip}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Поки що немає поїздок.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 16,
  },

  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    marginRight: 8,
  },

  sortLabel: {
    color: "#64748B",
    fontSize: 14,
    marginBottom: 14,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },

  title: {
    flex: 1,
    fontSize: 19,
    fontWeight: "bold",
    color: "#0F172A",
  },

  destination: {
    fontSize: 16,
    color: "#475569",
    marginBottom: 8,
  },

  date: {
    fontSize: 14,
    color: "#64748B",
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },

  days: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D9488",
  },

  status: {
    backgroundColor: "#CCFBF1",
    color: "#0F766E",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: "600",
  },

  pastStatus: {
    backgroundColor: "#E2E8F0",
    color: "#64748B",
  },

  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#64748B",
  },
});