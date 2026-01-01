import express from "express";

const router = express.Router();
import {
  createWorkspace,
  getWorkSpace,
  // sss
  sendInvite,
  autoAcceptInvite,
} from "../controllers/workspace.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import upload from "../middleware/multer.js";

router.post(
  "/create",
  authMiddleware,
  upload.single("image_url"),
  createWorkspace
);

// Get the WorkSpace
router.get("/getWork", authMiddleware, getWorkSpace);

// send Invite
router.post("/invite", authMiddleware, sendInvite);

// Auto Accept Invite
router.get("/autoAccept", autoAcceptInvite);

export default router;
