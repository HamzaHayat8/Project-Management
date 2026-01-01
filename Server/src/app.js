import express from "express";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());
import cors from "cors";

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.urlencoded({ extended: true }));

// User Routes
import userRoutes from "./routes/user.route.js";
app.use("/api/user", userRoutes);

// Create Workspace Routes
import workspaceRoutes from "./routes/workspace.route.js";
app.use("/workspace", workspaceRoutes);

// Create Project Routes
import projectRoutes from "./routes/project.route.js";
app.use("/project", projectRoutes);

// Create Task Routes
import taskRoutes from "./routes/task.route.js";
app.use("/task", taskRoutes);

export default app;
