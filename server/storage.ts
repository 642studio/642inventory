import {
  users, boxes, items, movements,
  type User, type InsertUser,
  type Box, type InsertBox,
  type Item, type InsertItem,
  type Movement, type InsertMovement,
} from "@shared/schema";
import { db } from "./db";
import { eq, sql, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getBoxes(): Promise<(Box & { item_count: number })[]>;
  getBox(boxId: string): Promise<Box | undefined>;
  createBox(box: InsertBox & { box_id: string; qr_url: string }): Promise<Box>;
  updateBox(boxId: string, box: Partial<InsertBox>): Promise<Box | undefined>;
  deleteBox(boxId: string): Promise<boolean>;
  getNextBoxNumber(categoryPrefix: string): Promise<number>;
  
  getItems(): Promise<Item[]>;
  getItem(itemId: string): Promise<Item | undefined>;
  getItemsByBox(boxId: string): Promise<Item[]>;
  createItem(item: InsertItem & { item_id: string; qr_url: string }): Promise<Item>;
  updateItem(itemId: string, item: Partial<InsertItem & { status: string }>): Promise<Item | undefined>;
  deleteItem(itemId: string): Promise<boolean>;
  getNextItemNumber(): Promise<number>;
  
  getMovements(): Promise<(Movement & { item_name: string })[]>;
  getMovementsByItem(itemId: string): Promise<Movement[]>;
  createMovement(movement: InsertMovement): Promise<Movement>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = crypto.randomUUID();
    const [user] = await db.insert(users).values({ ...insertUser, id }).returning();
    return user;
  }

  async getBoxes(): Promise<(Box & { item_count: number })[]> {
    const result = await db
      .select({
        box_id: boxes.box_id,
        name: boxes.name,
        category: boxes.category,
        level: boxes.level,
        description: boxes.description,
        qr_url: boxes.qr_url,
        created_at: boxes.created_at,
        item_count: sql<number>`CAST(COUNT(${items.item_id}) AS INTEGER)`,
      })
      .from(boxes)
      .leftJoin(items, eq(boxes.box_id, items.box_id))
      .groupBy(boxes.box_id)
      .orderBy(desc(boxes.created_at));
    return result;
  }

  async getBox(boxId: string): Promise<Box | undefined> {
    const [box] = await db.select().from(boxes).where(eq(boxes.box_id, boxId));
    return box || undefined;
  }

  async createBox(box: InsertBox & { box_id: string; qr_url: string }): Promise<Box> {
    const [newBox] = await db.insert(boxes).values(box).returning();
    return newBox;
  }

  async updateBox(boxId: string, box: Partial<InsertBox>): Promise<Box | undefined> {
    const [updated] = await db
      .update(boxes)
      .set(box)
      .where(eq(boxes.box_id, boxId))
      .returning();
    return updated || undefined;
  }

  async deleteBox(boxId: string): Promise<boolean> {
    const result = await db.delete(boxes).where(eq(boxes.box_id, boxId)).returning();
    return result.length > 0;
  }

  async getNextBoxNumber(categoryPrefix: string): Promise<number> {
    const pattern = `${categoryPrefix}-%`;
    const result = await db
      .select({ box_id: boxes.box_id })
      .from(boxes)
      .where(sql`${boxes.box_id} LIKE ${pattern}`);
    
    if (result.length === 0) return 1;
    
    const numbers = result.map((r) => {
      const parts = r.box_id.split("-");
      return parseInt(parts[parts.length - 1], 10) || 0;
    });
    return Math.max(...numbers) + 1;
  }

  async getItems(): Promise<Item[]> {
    return db.select().from(items).orderBy(desc(items.created_at));
  }

  async getItem(itemId: string): Promise<Item | undefined> {
    const [item] = await db.select().from(items).where(eq(items.item_id, itemId));
    return item || undefined;
  }

  async getItemsByBox(boxId: string): Promise<Item[]> {
    return db.select().from(items).where(eq(items.box_id, boxId));
  }

  async createItem(item: InsertItem & { item_id: string; qr_url: string }): Promise<Item> {
    const [newItem] = await db.insert(items).values({ ...item, status: "available" }).returning();
    return newItem;
  }

  async updateItem(itemId: string, item: Partial<InsertItem & { status: string }>): Promise<Item | undefined> {
    const [updated] = await db
      .update(items)
      .set(item)
      .where(eq(items.item_id, itemId))
      .returning();
    return updated || undefined;
  }

  async deleteItem(itemId: string): Promise<boolean> {
    const result = await db.delete(items).where(eq(items.item_id, itemId)).returning();
    return result.length > 0;
  }

  async getNextItemNumber(): Promise<number> {
    const result = await db
      .select({ item_id: items.item_id })
      .from(items);
    
    if (result.length === 0) return 1;
    
    const numbers = result.map((r) => {
      const parts = r.item_id.split("-");
      return parseInt(parts[1], 10) || 0;
    });
    return Math.max(...numbers) + 1;
  }

  async getMovements(): Promise<(Movement & { item_name: string })[]> {
    const result = await db
      .select({
        movement_id: movements.movement_id,
        item_id: movements.item_id,
        type: movements.type,
        user: movements.user,
        project: movements.project,
        date: movements.date,
        notes: movements.notes,
        item_name: items.name,
      })
      .from(movements)
      .innerJoin(items, eq(movements.item_id, items.item_id))
      .orderBy(desc(movements.date));
    return result;
  }

  async getMovementsByItem(itemId: string): Promise<Movement[]> {
    return db
      .select()
      .from(movements)
      .where(eq(movements.item_id, itemId))
      .orderBy(desc(movements.date));
  }

  async createMovement(movement: InsertMovement): Promise<Movement> {
    const [newMovement] = await db.insert(movements).values(movement).returning();
    return newMovement;
  }
}

export const storage = new DatabaseStorage();
