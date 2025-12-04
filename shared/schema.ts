import { pgTable, text, varchar, integer, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const boxes = pgTable("boxes", {
  box_id: varchar("box_id", { length: 20 }).primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  level: text("level").notNull(),
  description: text("description").default(""),
  qr_url: text("qr_url"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const items = pgTable("items", {
  item_id: varchar("item_id", { length: 20 }).primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  box_id: varchar("box_id", { length: 20 }).references(() => boxes.box_id).notNull(),
  condition: text("condition").notNull().default("good"),
  status: text("status").notNull().default("available"),
  notes: text("notes").default(""),
  qr_url: text("qr_url"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const movements = pgTable("movements", {
  movement_id: serial("movement_id").primaryKey(),
  item_id: varchar("item_id", { length: 20 }).references(() => items.item_id).notNull(),
  type: text("type").notNull(),
  user: text("user").notNull(),
  project: text("project").default(""),
  date: timestamp("date").defaultNow().notNull(),
  notes: text("notes").default(""),
});

export const insertBoxSchema = createInsertSchema(boxes).omit({
  box_id: true,
  qr_url: true,
  created_at: true,
});

export const insertItemSchema = createInsertSchema(items).omit({
  item_id: true,
  qr_url: true,
  created_at: true,
  status: true,
});

export const insertMovementSchema = createInsertSchema(movements).omit({
  movement_id: true,
  date: true,
});

export type InsertBox = z.infer<typeof insertBoxSchema>;
export type Box = typeof boxes.$inferSelect;

export type InsertItem = z.infer<typeof insertItemSchema>;
export type Item = typeof items.$inferSelect;

export type InsertMovement = z.infer<typeof insertMovementSchema>;
export type Movement = typeof movements.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
