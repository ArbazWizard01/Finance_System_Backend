import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { updateRole, getAllUsers, toggleUserStatus } from "../controllers/user.controller";


const router = Router();

router.patch("/:id/role", authMiddleware, authorize("admin"), updateRole);

router.get("/", authMiddleware, authorize("admin"), getAllUsers);

router.patch(
  "/:id/status",
  authMiddleware,
  authorize("admin"),
  toggleUserStatus
);

export default router;
