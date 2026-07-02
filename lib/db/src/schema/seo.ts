import { pgTable, serial, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const seoMetaTable = pgTable("seo_meta", {
  id: serial("id").primaryKey(),
  page: text("page").notNull().unique(),
  titleAr: text("title_ar").notNull().default(""),
  titleEn: text("title_en").notNull().default(""),
  descriptionAr: text("description_ar").notNull().default(""),
  descriptionEn: text("description_en").notNull().default(""),
});

export const insertSeoMetaSchema = createInsertSchema(seoMetaTable).omit({ id: true });
export type InsertSeoMeta = z.infer<typeof insertSeoMetaSchema>;
export type SeoMetaRow = typeof seoMetaTable.$inferSelect;
