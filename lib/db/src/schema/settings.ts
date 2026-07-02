import { pgTable, serial, text, integer, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const settingsTable = pgTable("settings", {
  id: serial("id").primaryKey(),
  logoUrl: text("logo_url"),
  heroType: text("hero_type").notNull().default("image"),
  heroImageUrl: text("hero_image_url"),
  heroVideoUrl: text("hero_video_url"),
  heroOverlayOpacity: real("hero_overlay_opacity").notNull().default(0.4),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  contactAddress: text("contact_address"),
  whatsappNumber: text("whatsapp_number"),
  socialLinks: jsonb("social_links").notNull().default({}),
  gaTrackingId: text("ga_tracking_id"),
  nameAr: text("name_ar").notNull().default(""),
  nameEn: text("name_en").notNull().default(""),
  titleAr: text("title_ar").notNull().default(""),
  titleEn: text("title_en").notNull().default(""),
  taglineAr: text("tagline_ar").notNull().default(""),
  taglineEn: text("tagline_en").notNull().default(""),
  projectsCount: integer("projects_count").notNull().default(0),
  yearsExperience: integer("years_experience").notNull().default(0),
  clientsCount: integer("clients_count").notNull().default(0),
  aboutAr: text("about_ar"),
  aboutEn: text("about_en"),
  philosophyAr: text("philosophy_ar"),
  philosophyEn: text("philosophy_en"),
  profileImageUrl: text("profile_image_url"),
  defaultLanguage: text("default_language").notNull().default("en"),
});

export const insertSettingsSchema = createInsertSchema(settingsTable).omit({ id: true });
export type InsertSettings = z.infer<typeof insertSettingsSchema>;
export type Settings = typeof settingsTable.$inferSelect;
