import Project from "../models/projects.js";
import Task from "../models/tasks.js";

// Get Tasks by Project ID
export const getTasksByProjectId = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const tasks = await Task.find({ projectId }).populate("assigneeId");
    res.status(200).json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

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

// update Task
export const updateTask = async (req, res) => {
  const { taskId, status } = req.body;
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { status },
      {
        new: true,
      }
    );
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
