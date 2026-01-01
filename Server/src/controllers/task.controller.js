import Project from "../models/projects.js";
import Task from "../models/tasks.js";

// Create Tasks
export const createTask = async (req, res) => {
  try {
    const { title, description, status, type, priority, assigneeId, due_date } =
      req.body;

    const projectId = req.params.projectId;

    if (!title?.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (!description?.trim()) {
      return res.status(400).json({ message: "Description is required" });
    }

    const task = await Task.create({
      title,
      description,
      status,
      type,
      priority,
      assigneeId,
      due_date,
      projectId,
    });

    await Project.findByIdAndUpdate(projectId, {
      $push: { tasks: task._id },
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
