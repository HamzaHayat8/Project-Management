import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res
        .status(401)
        .json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (optional: remove password)
    req.user = await User.findById(decoded.userId).select("-password");

    next();
  } catch (error) {
    console.error("Auth error:", error);
    return res.status(401).json({ message: "Token is invalid or expired" });
  }
};
