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

import {
    getOpenChecklist,
    toggleChecklistItem,
} from "../../src/db/queries";

export default function ChecklistScreen() {
  const { data: items, error } = useLiveQuery(
    getOpenChecklist()
  );

  function completeItem(id: number) {
    try {
      toggleChecklistItem(id, true);
    } catch {
      Alert.alert(
        "Помилка",
        "Не вдалося оновити пункт."
      );
    }
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Помилка завантаження чекліста</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>
        Незакриті пункти: {items.length}
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => completeItem(item.id)}
          >
            <Ionicons
              name="square-outline"
              size={27}
              color="#0D9488"
            />

            <View style={styles.textContainer}>
              <Text style={styles.title}>
                {item.title}
              </Text>

              <Text style={styles.tripTitle}>
                {item.tripTitle}
              </Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.center}>
            <Ionicons
              name="checkmark-circle-outline"
              size={64}
              color="#0D9488"
            />

            <Text style={styles.emptyTitle}>
              Усе виконано!
            </Text>

            <Text style={styles.emptyText}>
              Незакритих пунктів немає.
            </Text>
          </View>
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

  subtitle: {
    color: "#64748B",
    fontSize: 15,
    marginBottom: 16,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0F172A",
  },

  tripTitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5,
  },

  center: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    gap: 12,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0F172A",
  },

  emptyText: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
  },
});