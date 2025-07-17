import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  idType: text("id_type").notNull(),
  idNumber: text("id_number").notNull(),
});

// Validation patterns for Aadhar and VoterID
const aadharPattern = /^\d{12}$/;
const voterIdPattern = /^[A-Z]{3}\d{7}$/;

export const insertUserSchema = createInsertSchema(users)
  .pick({
    username: true,
    password: true,
  })
  .extend({
    idType: z.enum(["aadhar", "voterid"]),
    idNumber: z.string().refine(
      (val) => {
        if (!val) return false;
        return true;
      },
      { message: "ID number is required" }
    ),
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;