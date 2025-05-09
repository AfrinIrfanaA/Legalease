import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes
  await setupAuth(app);

  // Use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // API routes that need authentication
  app.get("/api/check-auth", (req, res) => {
    res.json({ authenticated: req.isAuthenticated() });
  });

  const httpServer = createServer(app);

  return httpServer;
}
