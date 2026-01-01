import express from "express";
const router = express.Router();
import {
  createProject,
  getProjects,
} from "../controllers/project.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

router.post("/create/:workspaceId", authMiddleware, createProject);

router.get("/getProjects/:workspaceId", authMiddleware, getProjects);

export default router;
