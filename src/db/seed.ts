import AsyncStorage from "@react-native-async-storage/async-storage";

import { db } from "./index";

import {
    checklistItems,
    memories,
    trips,
} from "./schema";

const SEED_KEY = "triplog_seeded_v1";

export async function seedDatabase() {
  const seeded = await AsyncStorage.getItem(SEED_KEY);

  if (seeded === "true") {
    return;
  }

  db.transaction((tx) => {
    const [rome] = tx
      .insert(trips)
      .values({
        title: "Подорож до Рима",
        destination: "Рим, Італія",
        startDate: "2027-01-15",
        endDate: "2027-01-20",
      })
      .returning()
      .all();

    const [prague] = tx
      .insert(trips)
      .values({
        title: "Вихідні у Празі",
        destination: "Прага, Чехія",
        startDate: "2027-02-10",
        endDate: "2027-02-13",
      })
      .returning()
      .all();

    const [berlin] = tx
      .insert(trips)
      .values({
        title: "Подорож до Берліна",
        destination: "Берлін, Німеччина",
        startDate: "2026-10-10",
        endDate: "2026-10-15",
      })
      .returning()
      .all();

    tx.insert(memories)
      .values([
        {
          tripId: berlin.id,
          text: "Відвідали Бранденбурзькі ворота.",
          date: "2026-10-11",
        },
        {
          tripId: berlin.id,
          text: "Прогулялися центром міста.",
          date: "2026-10-12",
        },
      ])
      .run();

    tx.insert(checklistItems)
      .values([
        {
          tripId: rome.id,
          title: "Купити квитки",
          done: false,
        },
        {
          tripId: rome.id,
          title: "Забронювати готель",
          done: false,
        },
        {
          tripId: rome.id,
          title: "Перевірити паспорт",
          done: true,
        },
        {
          tripId: prague.id,
          title: "Зібрати валізу",
          done: false,
        },
        {
          tripId: prague.id,
          title: "Скласти маршрут",
          done: false,
        },
        {
          tripId: berlin.id,
          title: "Купити квитки",
          done: true,
        },
      ])
      .run();
  });

  await AsyncStorage.setItem(SEED_KEY, "true");
}