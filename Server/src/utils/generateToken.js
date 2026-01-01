import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const generateInviteToken = (email, workspaceId) => {
  return jwt.sign({ email, workspaceId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export default generateInviteToken;
