import User from "../models/userModel.js";
import Workspace from "../models/workspace.js";
import generateInviteToken from "../utils/generateToken.js";
import transporter from "../config/nodemailer.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import cloudinary from "../config/cloudinary.js";

dotenv.config();

// Create a new workspace
export const createWorkspace = async (req, res) => {
  try {
    const { name, slug } = req.body;
    const userId = req.user.id;

    const image = req.file;

    const workspaceImage = await cloudinary.uploader.upload(image.path, {
      folder: "users",
    });

    if (!name || !slug) {
      return res.status(400).json({ error: "Name and slug are required" });
    }

    const existing = await Workspace.findOne({ slug });
    if (existing) {
      return res
        .status(400)
        .json({ error: "Slug already taken, choose another" });
    }

    // 3) Create workspace
    const workspace = await Workspace.create({
      name,
      slug,
      ownerId: userId,
      image_url: workspaceImage.secure_url,
      members: [userId],
    });

    return res.status(201).json({
      message: "Workspace created successfully",
      workspace,
    });
  } catch (error) {
    console.error("Workspace Create Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Get WorkSpace
export const getWorkSpace = async (req, res) => {
  try {
    const userId = req.user.id;

    const workspaces = await Workspace.find({ ownerId: userId })
      .populate({
        path: "projects",
        populate: {
          path: "tasks",
          populate: {
            path: "assigneeId",
            model: "User",
            select: "name email image _id",
          },
        },
      })
      .populate({
        path: "members",
        select: "name email image _id image",
      });

    res.status(200).json(workspaces);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Send Email
export const sendInvite = async (req, res) => {
  const { email, workspaceId } = req.body;

  try {
    const workspace = await Workspace.findById(workspaceId);
    if (!workspace)
      return res.status(404).json({ message: "Workspace not found" });

    const token = generateInviteToken(email, workspaceId);

    const inviteLink = `${process.env.BACKEND_URL}/workspace/autoAccept?token=${token}`;

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Workspace Invitation",
      html: `<p>
      You are invited to join workspace.
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
      when an unknown printer took a galley of type and scrambled it to make a type specimen book.
      It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. 
      It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages.
      </p>
             <a href="${inviteLink}">Join Now</a>`,
    });

    res.json({ message: "Invite sent successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error sending invite", err });
  }
};

// accept invite
export const autoAcceptInvite = async (req, res) => {
  const { token } = req.query;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { email, workspaceId } = decoded;

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) {
      return res.status(404).send("Workspace not found");
    }

    let user = await User.findOne({ email });

    if (!user) {
      // If no account → redirect to signup page
      return res.redirect(
        `${process.env.FRONTEND_URL}/signup?email=${email}&token=${token}`
      );
    }

    // If user already added
    if (workspace.members.includes(user._id)) {
      return res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
    }

    // Add user to workspace
    workspace.members.push(user._id);
    await workspace.save();

    // Redirect to workspace dashboard
    return res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
  } catch (error) {
    console.log(error);
    return res.status(400).send("Invalid or expired invite link");
  }
};
