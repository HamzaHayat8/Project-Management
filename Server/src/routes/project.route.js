import express from "express";
const router = express.Router();
import {
  createProject,
  getProjects,
  updateProject,
} from "../controllers/project.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

router.post("/create/:workspaceId", authMiddleware, createProject);

// update project
router.put("/update/:projectId", authMiddleware, updateProject);

router.get("/getProjects/:workspaceId", authMiddleware, getProjects);

export default router;
