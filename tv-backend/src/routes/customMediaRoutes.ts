// Энэ файл Custom Media API route-уудыг зааж байна (/api/v1/custom-media).

import { Router } from "express";
import {
  createCustomMediaHandler,
  deleteCustomMediaHandler,
  getCustomMediaHandler,
} from "../controllers/customMediaController.js";
import { authRequired } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validation.js";
import {
  customMediaCreateSchema,
  customMediaDeleteSchema,
} from "../utils/validation.js";

const router = Router();

// Бүх custom-media route Clerk auth шаардлагатай (401 JSON буцаана)
router.use(authRequired);

router.get("/", getCustomMediaHandler);
router.post("/", validateRequest(customMediaCreateSchema), createCustomMediaHandler);
router.delete("/:mediaId", validateRequest(customMediaDeleteSchema), deleteCustomMediaHandler);

export default router;
