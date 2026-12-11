import {
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";

export const trips = sqliteTable("trips", {
  id: integer("id")
    .primaryKey({ autoIncrement: true }),

  title: text("title").notNull(),

  destination: text("destination").notNull(),

  startDate: text("start_date").notNull(),

  endDate: text("end_date").notNull(),

  coverUrl: text("cover_url"),
});

export const memories = sqliteTable("memories", {
  id: integer("id")
    .primaryKey({ autoIncrement: true }),

  tripId: integer("trip_id")
    .notNull()
    .references(() => trips.id, {
      onDelete: "cascade",
    }),

  text: text("text").notNull(),

  date: text("date").notNull(),
});

export const checklistItems = sqliteTable(
  "checklist_items",
  {
    id: integer("id")
      .primaryKey({ autoIncrement: true }),

    tripId: integer("trip_id")
      .notNull()
      .references(() => trips.id, {
        onDelete: "cascade",
      }),

    title: text("title").notNull(),

    done: integer("done", { mode: "boolean" })
      .notNull()
      .default(false),
  }
);

export type Trip = typeof trips.$inferSelect;

export type Memory = typeof memories.$inferSelect;

export type ChecklistItem =
  typeof checklistItems.$inferSelect;