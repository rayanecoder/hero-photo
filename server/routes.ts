import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistEntrySchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Waitlist endpoint
  app.post("/api/waitlist", async (req, res) => {
    try {
      const result = insertWaitlistEntrySchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validationError.message 
        });
      }

      const entry = await storage.addToWaitlist(result.data);
      
      return res.status(201).json({
        message: "Successfully added to waitlist",
        entry: {
          id: entry.id,
          email: entry.email,
          createdAt: entry.createdAt
        }
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Email already registered in waitlist") {
        return res.status(409).json({ 
          error: "Email already registered in waitlist" 
        });
      }
      
      console.error("Error adding to waitlist:", error);
      return res.status(500).json({ 
        error: "Internal server error" 
      });
    }
  });

  // Get all waitlist entries (for admin/testing purposes)
  app.get("/api/waitlist", async (_req, res) => {
    try {
      const entries = await storage.getWaitlistEntries();
      return res.json({ 
        count: entries.length,
        entries 
      });
    } catch (error) {
      console.error("Error fetching waitlist:", error);
      return res.status(500).json({ 
        error: "Internal server error" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
