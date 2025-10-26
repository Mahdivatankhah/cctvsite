import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const portfolioCategories = pgTable("portfolio_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
});

export const manager = pgTable("manager", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
});

export const employees = pgTable("employees", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
});

export const insertPortfolioCategorySchema = createInsertSchema(portfolioCategories).omit({
  id: true,
});

export const insertManagerSchema = createInsertSchema(manager).omit({
  id: true,
});

export const insertEmployeeSchema = createInsertSchema(employees).omit({
  id: true,
});

export type InsertPortfolioCategory = z.infer<typeof insertPortfolioCategorySchema>;
export type PortfolioCategory = typeof portfolioCategories.$inferSelect;

export type InsertManager = z.infer<typeof insertManagerSchema>;
export type Manager = typeof manager.$inferSelect;

export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;
export type Employee = typeof employees.$inferSelect;
