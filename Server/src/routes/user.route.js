import express from "express";
const router = express.Router();

import {
  signupUser,
  loginUser,
  getUser,
  logoutUser,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import upload from "../middleware/multer.js";

router.post("/signup", upload.single("image"), signupUser);
router.post("/login", loginUser);
router.post("/logout", authMiddleware, logoutUser);

// Get user
router.get("/user", authMiddleware, getUser);

export default router;
