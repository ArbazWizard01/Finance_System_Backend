import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { validate } from "../middleware/validate.middleware";
import {
  createRecordSchema,
  updateRecordSchema,
} from "../validators/record.validator";
import {
  create,
  getAll,
  update,
  remove,
} from "../controllers/record.controller";

const router = Router();

router.post(
  "/",
  authMiddleware,
  authorize("admin", "analyst"),
  validate(createRecordSchema),
  create,
);

router.get("/", authMiddleware, authorize("admin", "analyst"), getAll);

router.put(
  "/:id",
  authMiddleware,
  authorize("admin"),
  validate(updateRecordSchema),
  update,
);

router.delete("/:id", authMiddleware, authorize("admin"), remove);

export default router;
