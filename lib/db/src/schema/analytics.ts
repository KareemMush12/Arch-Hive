import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const pageviewsTable = pgTable("pageviews", {
  id: serial("id").primaryKey(),
  page: text("page").notNull(),
  projectSlug: text("project_slug"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPageviewSchema = createInsertSchema(pageviewsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertPageview = z.infer<typeof insertPageviewSchema>;
export type PageviewRow = typeof pageviewsTable.$inferSelect;
