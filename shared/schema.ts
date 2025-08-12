import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  content: text("content").notNull(),
  analysis: jsonb("analysis"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertDocumentSchema = createInsertSchema(documents).pick({
  filename: true,
  content: true,
  analysis: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

// Analysis types
export const RiskLevel = z.enum(["high", "medium", "low"]);

export const ClauseAnalysis = z.object({
  title: z.string(),
  text: z.string(),
  riskLevel: RiskLevel,
  riskAssessment: z.string(),
  recommendation: z.string(),
});

export const DocumentAnalysis = z.object({
  totalClauses: z.number(),
  highRisk: z.number(),
  mediumRisk: z.number(),
  lowRisk: z.number(),
  clauses: z.array(ClauseAnalysis),
  overallRecommendations: z.array(z.string()),
  analysisDate: z.string(),
});

export type ClauseAnalysisType = z.infer<typeof ClauseAnalysis>;
export type DocumentAnalysisType = z.infer<typeof DocumentAnalysis>;
