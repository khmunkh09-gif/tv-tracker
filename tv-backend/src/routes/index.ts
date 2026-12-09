// Routes модулийн экспорт - бүх route-г нэгтгэнэ
import { Router } from "express";
import libraryRoutes from "./libraryRoutes.js";
import customMediaRoutes from "./customMediaRoutes.js";

const router = Router();

// API v1 routes
router.use("/library", libraryRoutes);
router.use("/custom-media", customMediaRoutes);

export default router;