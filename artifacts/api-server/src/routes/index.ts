import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import settingsRouter from "./settings";
import seoRouter from "./seo";
import servicesRouter from "./services";
import projectsRouter from "./projects";
import testimonialsRouter from "./testimonials";
import contactMessagesRouter from "./contactMessages";
import analyticsRouter from "./analytics";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(settingsRouter);
router.use(seoRouter);
router.use(servicesRouter);
router.use(projectsRouter);
router.use(testimonialsRouter);
router.use(contactMessagesRouter);
router.use(analyticsRouter);
router.use(storageRouter);

export default router;
