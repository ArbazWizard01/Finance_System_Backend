import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { summary, category, trends, recent } from "../controllers/dashboard.controller";

const router = Router();

router.get("/summary", authMiddleware, authorize("admin", "analyst", "viewer"), summary);

router.get(
  "/category",
  authMiddleware,
  authorize("admin", "analyst"),
  category,
);

router.get("/trends", authMiddleware, authorize("admin", "analyst"), trends);

router.get(
  "/recent",
  authMiddleware,
  authorize("admin", "analyst"),
  recent
);

trends

export default router;
