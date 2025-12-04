import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBoxSchema, insertItemSchema, insertMovementSchema } from "@shared/schema";
import { classifyItem, getCategoryPrefix } from "./utils/classifier";
import { generateBoxId, generateItemId, generateQrUrl } from "./utils/idGenerator";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  const getBaseUrl = (req: Request) => {
    const protocol = (req.headers["x-forwarded-proto"] as string) || req.protocol || "http";
    const host = (req.headers["x-forwarded-host"] as string) || req.get("host") || "localhost:5000";
    return `${protocol}://${host}`;
  };

  app.get("/api/boxes", async (req, res) => {
    try {
      const boxes = await storage.getBoxes();
      res.json(boxes);
    } catch (error) {
      console.error("Error fetching boxes:", error);
      res.status(500).json({ error: "Failed to fetch boxes" });
    }
  });

  app.get("/api/boxes/:boxId", async (req, res) => {
    try {
      const box = await storage.getBox(req.params.boxId);
      if (!box) {
        return res.status(404).json({ error: "Box not found" });
      }
      const items = await storage.getItemsByBox(req.params.boxId);
      res.json({ ...box, items });
    } catch (error) {
      console.error("Error fetching box:", error);
      res.status(500).json({ error: "Failed to fetch box" });
    }
  });

  app.post("/api/boxes", async (req, res) => {
    try {
      const parsed = insertBoxSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid box data", details: parsed.error.errors });
      }

      const categoryPrefix = getCategoryPrefix(parsed.data.category);
      const nextNumber = await storage.getNextBoxNumber(categoryPrefix);
      const boxId = generateBoxId(categoryPrefix, nextNumber);
      const qrUrl = generateQrUrl("box", boxId, getBaseUrl(req as any));

      const box = await storage.createBox({
        ...parsed.data,
        box_id: boxId,
        qr_url: qrUrl,
      });

      res.status(201).json(box);
    } catch (error) {
      console.error("Error creating box:", error);
      res.status(500).json({ error: "Failed to create box" });
    }
  });

  app.patch("/api/boxes/:boxId", async (req, res) => {
    try {
      const updates = insertBoxSchema.partial().safeParse(req.body);
      if (!updates.success) {
        return res.status(400).json({ error: "Invalid update data", details: updates.error.errors });
      }

      const box = await storage.updateBox(req.params.boxId, updates.data);
      if (!box) {
        return res.status(404).json({ error: "Box not found" });
      }
      res.json(box);
    } catch (error) {
      console.error("Error updating box:", error);
      res.status(500).json({ error: "Failed to update box" });
    }
  });

  app.delete("/api/boxes/:boxId", async (req, res) => {
    try {
      const items = await storage.getItemsByBox(req.params.boxId);
      if (items.length > 0) {
        return res.status(400).json({ error: "Cannot delete box with items. Remove items first." });
      }

      const deleted = await storage.deleteBox(req.params.boxId);
      if (!deleted) {
        return res.status(404).json({ error: "Box not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting box:", error);
      res.status(500).json({ error: "Failed to delete box" });
    }
  });

  app.get("/api/items", async (req, res) => {
    try {
      const items = await storage.getItems();
      res.json(items);
    } catch (error) {
      console.error("Error fetching items:", error);
      res.status(500).json({ error: "Failed to fetch items" });
    }
  });

  app.get("/api/items/:itemId", async (req, res) => {
    try {
      const item = await storage.getItem(req.params.itemId);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      const movements = await storage.getMovementsByItem(req.params.itemId);
      res.json({ ...item, movements });
    } catch (error) {
      console.error("Error fetching item:", error);
      res.status(500).json({ error: "Failed to fetch item" });
    }
  });

  app.post("/api/items", async (req, res) => {
    try {
      const { name, box_id, condition, notes, category: providedCategory } = req.body;
      
      const classification = classifyItem(name);
      const category = providedCategory || classification.category;

      const parsed = insertItemSchema.safeParse({
        name,
        box_id,
        condition: condition || "good",
        notes: notes || "",
        category,
      });

      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid item data", details: parsed.error.errors });
      }

      const box = await storage.getBox(box_id);
      if (!box) {
        return res.status(400).json({ error: "Box not found" });
      }

      const nextNumber = await storage.getNextItemNumber();
      const itemId = generateItemId(nextNumber);
      const qrUrl = generateQrUrl("item", itemId, getBaseUrl(req as any));

      const item = await storage.createItem({
        ...parsed.data,
        item_id: itemId,
        qr_url: qrUrl,
      });

      res.status(201).json({
        ...item,
        classification: {
          category: classification.category,
          confidence: classification.confidence,
        },
      });
    } catch (error) {
      console.error("Error creating item:", error);
      res.status(500).json({ error: "Failed to create item" });
    }
  });

  app.patch("/api/items/:itemId", async (req, res) => {
    try {
      const item = await storage.updateItem(req.params.itemId, req.body);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error updating item:", error);
      res.status(500).json({ error: "Failed to update item" });
    }
  });

  app.delete("/api/items/:itemId", async (req, res) => {
    try {
      const deleted = await storage.deleteItem(req.params.itemId);
      if (!deleted) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting item:", error);
      res.status(500).json({ error: "Failed to delete item" });
    }
  });

  app.post("/api/items/:itemId/checkout", async (req, res) => {
    try {
      const movementData = insertMovementSchema.safeParse({
        item_id: req.params.itemId,
        type: "checkout",
        user: req.body.user,
        project: req.body.project || "",
        notes: req.body.notes || "",
      });

      if (!movementData.success) {
        return res.status(400).json({ error: "Invalid checkout data", details: movementData.error.errors });
      }

      const item = await storage.getItem(req.params.itemId);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }

      if (item.status === "checked-out") {
        return res.status(400).json({ error: "Item is already checked out" });
      }

      await storage.updateItem(req.params.itemId, { status: "checked-out" });
      const movement = await storage.createMovement(movementData.data);

      res.status(201).json(movement);
    } catch (error) {
      console.error("Error checking out item:", error);
      res.status(500).json({ error: "Failed to check out item" });
    }
  });

  app.post("/api/items/:itemId/checkin", async (req, res) => {
    try {
      const movementData = insertMovementSchema.safeParse({
        item_id: req.params.itemId,
        type: "checkin",
        user: req.body.user,
        project: req.body.project || "",
        notes: req.body.notes || "",
      });

      if (!movementData.success) {
        return res.status(400).json({ error: "Invalid checkin data", details: movementData.error.errors });
      }

      const item = await storage.getItem(req.params.itemId);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }

      if (item.status === "available") {
        return res.status(400).json({ error: "Item is already available" });
      }

      await storage.updateItem(req.params.itemId, { status: "available" });
      const movement = await storage.createMovement(movementData.data);

      res.status(201).json(movement);
    } catch (error) {
      console.error("Error checking in item:", error);
      res.status(500).json({ error: "Failed to check in item" });
    }
  });

  app.get("/api/movements", async (req, res) => {
    try {
      const movements = await storage.getMovements();
      res.json(movements);
    } catch (error) {
      console.error("Error fetching movements:", error);
      res.status(500).json({ error: "Failed to fetch movements" });
    }
  });

  app.get("/api/classify", (req, res) => {
    const name = req.query.name as string;
    if (!name) {
      return res.status(400).json({ error: "Name parameter is required" });
    }
    const classification = classifyItem(name);
    res.json(classification);
  });

  return httpServer;
}
