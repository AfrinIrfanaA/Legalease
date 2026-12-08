import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  idType: text("id_type").notNull(),
  idNumber: text("id_number").notNull(),
  role: text("role").notNull().default("user"),
});

// Validation patterns for Aadhar and VoterID
const aadharPattern = /^\d{12}$/;
const voterIdPattern = /^[A-Z]{3}\d{7}$/;

export const insertUserSchema = createInsertSchema(users)
  .pick({
    username: true,
    password: true,
    idType: true,
    idNumber: true,
    role: true,
  })
  .extend({
    name: z.string().trim().min(2, "Name must be at least 2 characters").optional(),
    idType: z.enum(["aadhar", "voterid"]),
    idNumber: z.string().min(1, "ID number is required"),
    role: z.enum(["user", "lawyer"]).default("user"),
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect & { name?: string };