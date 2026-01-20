import express from "express";
const router = express.Router();

import {
  createTask,
  getTasksByProjectId,
  updateTask,
} from "../controllers/task.controller.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

router.get("/project/:projectId", authMiddleware, getTasksByProjectId);
router.post("/create/:projectId", authMiddleware, createTask);
router.put("/update", authMiddleware, updateTask);

export default router;
