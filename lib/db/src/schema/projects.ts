import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const projectsTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleAr: text("title_ar").notNull(),
  titleEn: text("title_en").notNull(),
  category: text("category").notNull(),
  coverImageUrl: text("cover_image_url"),
  images: text("images").array().notNull().default([]),
  beforeImages: text("before_images").array().notNull().default([]),
  afterImages: text("after_images").array().notNull().default([]),
  descriptionAr: text("description_ar").notNull().default(""),
  descriptionEn: text("description_en").notNull().default(""),
  problemAr: text("problem_ar").notNull().default(""),
  problemEn: text("problem_en").notNull().default(""),
  solutionAr: text("solution_ar").notNull().default(""),
  solutionEn: text("solution_en").notNull().default(""),
  area: text("area"),
  location: text("location"),
  duration: text("duration"),
  roleAr: text("role_ar"),
  roleEn: text("role_en"),
  featured: boolean("featured").notNull().default(false),
  viewCount: integer("view_count").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projectsTable).omit({
  id: true,
  createdAt: true,
  viewCount: true,
});
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type ProjectRow = typeof projectsTable.$inferSelect;
