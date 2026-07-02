import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, seoMetaTable } from "@workspace/db";
import { UpdateSeoMetaParams, UpdateSeoMetaBody } from "@workspace/api-zod";
import { requireAdmin } from "../lib/auth";

const router: IRouter = Router();

const DEFAULT_PAGES = ["home", "about", "services", "portfolio", "testimonials", "contact"];

router.get("/seo", async (_req, res): Promise<void> => {
  const rows = await db.select().from(seoMetaTable);
  const existingPages = new Set(rows.map((r) => r.page));
  const missing = DEFAULT_PAGES.filter((p) => !existingPages.has(p));

  if (missing.length > 0) {
    const inserted = await db
      .insert(seoMetaTable)
      .values(missing.map((page) => ({ page })))
      .returning();
    res.json([...rows, ...inserted]);
    return;
  }

  res.json(rows);
});

router.patch("/seo/:page", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateSeoMetaParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateSeoMetaBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [existing] = await db
    .select()
    .from(seoMetaTable)
    .where(eq(seoMetaTable.page, params.data.page));

  let result;
  if (existing) {
    [result] = await db
      .update(seoMetaTable)
      .set(parsed.data)
      .where(eq(seoMetaTable.page, params.data.page))
      .returning();
  } else {
    [result] = await db
      .insert(seoMetaTable)
      .values({ page: params.data.page, ...parsed.data })
      .returning();
  }

  res.json(result);
});

export default router;
