import { desc, eq, sql } from "drizzle-orm";
import { getToday } from "../lib/dates";
import { db } from "./index";
import {
    checklistItems,
    memories,
    trips,
} from "./schema";

// TRIPS

export function getTrips(upcomingFirst: boolean) {
  const today = getToday();

  return db
    .select()
    .from(trips)
    .orderBy(
      sql`CASE
        WHEN ${trips.endDate} >= ${today}
        THEN ${upcomingFirst ? 0 : 1}
        ELSE ${upcomingFirst ? 1 : 0}
      END`,

      sql`CASE
        WHEN ${trips.endDate} >= ${today}
        THEN ${trips.startDate}
      END ASC`,

      sql`CASE
        WHEN ${trips.endDate} < ${today}
        THEN ${trips.startDate}
      END DESC`
    );
}

export function getTripById(id: number) {
  return db
    .select()
    .from(trips)
    .where(eq(trips.id, id));
}

export function createTrip(
  data: typeof trips.$inferInsert
) {
  return db.insert(trips).values(data).run();
}

export function updateTrip(
  id: number,
  data: Partial<Omit<typeof trips.$inferInsert, "id">>
) {
  return db
    .update(trips)
    .set(data)
    .where(eq(trips.id, id))
    .run();
}

export function deleteTrip(id: number) {
  return db
    .delete(trips)
    .where(eq(trips.id, id))
    .run();
}

// MEMORIES

export function getMemories(tripId: number) {
  return db
    .select()
    .from(memories)
    .where(eq(memories.tripId, tripId))
    .orderBy(desc(memories.date));
}

export function createMemory(
  data: typeof memories.$inferInsert
) {
  return db.insert(memories).values(data).run();
}

export function deleteMemory(id: number) {
  return db
    .delete(memories)
    .where(eq(memories.id, id))
    .run();
}

// CHECKLIST

export function getChecklist(tripId: number) {
  return db
    .select()
    .from(checklistItems)
    .where(eq(checklistItems.tripId, tripId));
}

export function getOpenChecklist() {
  return db
    .select({
      id: checklistItems.id,
      title: checklistItems.title,
      done: checklistItems.done,
      tripId: checklistItems.tripId,
      tripTitle: trips.title,
    })
    .from(checklistItems)
    .innerJoin(
      trips,
      eq(checklistItems.tripId, trips.id)
    )
    .where(eq(checklistItems.done, false));
}

export function createChecklistItem(
  data: typeof checklistItems.$inferInsert
) {
  return db
    .insert(checklistItems)
    .values(data)
    .run();
}

export function toggleChecklistItem(
  id: number,
  done: boolean
) {
  return db
    .update(checklistItems)
    .set({ done })
    .where(eq(checklistItems.id, id))
    .run();
}

export function deleteChecklistItem(id: number) {
  return db
    .delete(checklistItems)
    .where(eq(checklistItems.id, id))
    .run();
}