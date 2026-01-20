import Project from "../models/projects.js";
import Workspace from "../models/workspace.js";

// Create  projects
export const createProject = async (req, res) => {
  try {
    const { name, description, priority, status, start_date, end_date } =
      req.body;
    const workspaceId = req.params.workspaceId;

    if (!name || !workspaceId) {
      return res.status(400).json({ message: "Name & workspaceId required" });
    }

    // 1) Create project
    const project = await Project.create({
      name,
      description,
      priority,
      status,
      start_date,
      end_date,
      workspaceId,
    });

    await Workspace.findByIdAndUpdate(workspaceId, {
      $push: { projects: project._id },
    });

    res.status(201).json({
      message: "Project created",
      project,
    });
  } catch (error) {
    console.error("Create Project Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// get all projects
export const getProjects = async (req, res) => {
  try {
    const workspaceId = req.params.workspaceId;

    const projects = await Project.find({ workspaceId }).populate("tasks");

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// update project
export const updateProject = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const {
      name,
      description,
      priority,
      status,
      start_date,
      end_date,
      progress,
    } = req.body;

    if (!projectId) {
      return res.status(400).json({ message: "Project will not found" });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      projectId,
      {
        name,
        description,
        priority,
        status,
        start_date,
        end_date,
        progress,
      },
      { new: true },
    );

    res.status(200).json(
      {
        message: "Project updated successfully",
        project: updatedProject,
      },
      { new: true },
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
