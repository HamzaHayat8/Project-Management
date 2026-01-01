import express from "express";
const router = express.Router();

import { createTask } from "../controllers/task.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

router.post("/create/:projectId", authMiddleware, createTask);

export default router;
