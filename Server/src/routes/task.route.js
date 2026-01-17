import express from "express";
const router = express.Router();

import {
  createTask,
  getTasksByProjectId,
} from "../controllers/task.controller.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

router.get("/project/:projectId", authMiddleware, getTasksByProjectId);
router.post("/create/:projectId", authMiddleware, createTask);

export default router;
