import { Router, type IRouter } from "express";
import { desc, count } from "drizzle-orm";
import { db, pageviewsTable, projectsTable } from "@workspace/db";
import { TrackPageviewBody } from "@workspace/api-zod";
import { requireAdmin } from "../lib/auth";

const router: IRouter = Router();

router.post("/analytics/pageview", async (req, res): Promise<void> => {
  const parsed = TrackPageviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await db.insert(pageviewsTable).values(parsed.data);
  res.sendStatus(204);
});

router.get("/analytics/summary", requireAdmin, async (_req, res): Promise<void> => {
  const [totalPageviews] = await db.select({ value: count() }).from(pageviewsTable);

  const mostViewedProjects = await db
    .select()
    .from(projectsTable)
    .orderBy(desc(projectsTable.viewCount))
    .limit(10);

  res.json({
    totalPageviews: totalPageviews.value,
    mostViewedProjects,
  });
});

export default router;
