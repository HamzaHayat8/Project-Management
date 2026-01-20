import { useUpdateTaskMutation } from "@/features/services/createtasks";
import {
  Bug,
  Calendar,
  GitCommit,
  MessageSquare,
  Square,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const TaskTable = ({ tasked }) => {
  const [editingTaskId, setEditingTaskId] = useState(null);

  const [updateTask] = useUpdateTaskMutation();

  const Priority = {
    HIGH: "bg-green-200 text-green-800",
    MEDIUM: "bg-blue-200 text-blue-800",
    LOW: "bg-red-200 text-red-800",
  };

  const typeIcons = {
    BUG: { icon: Bug, color: "text-red-600" },
    FEATURE: { icon: Zap, color: "text-blue-600" },
    TASK: { icon: Square, color: "text-green-600" },
    IMPROVEMENT: { icon: GitCommit, color: "text-purple-600" },
    OTHER: { icon: MessageSquare, color: "text-amber-600" },
  };

  const [tasks, setTasks] = useState({
    status: "ALL",
    type: "ALL",
    priority: "ALL",
    assignee: "ALL",
  });

  const [projectes, setProjects] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTasks((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    let projects = tasked || [];

    if (tasks.status !== "ALL") {
      projects = projects.filter((p) => p.status === tasks.status);
    }

    if (tasks.type !== "ALL") {
      projects = projects.filter((p) => p.type === tasks.type);
    }

    if (tasks.priority !== "ALL") {
      projects = projects.filter((p) => p.priority === tasks.priority);
    }

    if (tasks.assignee !== "ALL") {
      projects = projects.filter((p) => p.assigneeId?.name === tasks.assignee);
    }

    setProjects(projects);
  }, [tasks, tasked]);

  const handleStatusUpdate = async (taskId, newStatus) => {
    await updateTask({ taskId, status: newStatus });
    toast.success(`Status is  ${newStatus.replace("_", " ")}`, {
      autoClose: 2000,
    });
    setEditingTaskId(null);
  };

  return (
    <div>
      <div className="grid grid-cols-8 gap-2">
        <select
          onChange={handleChange}
          name="status"
          className="w-full px-3 py-1 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
        >
          <option value="ALL">All Status</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Done</option>
        </select>

        <select
          onChange={handleChange}
          name="type"
          className="w-full px-3 py-1 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
        >
          <option value="ALL">All Type</option>
          <option value="BUG">Bug</option>
          <option value="FEATURE">Feature</option>
          <option value="TASK">Task</option>
          <option value="IMPROVEMENT">Improvement</option>
          <option value="OTHER">Other</option>
        </select>

        <select
          name="priority"
          onChange={handleChange}
          className="w-full px-3 py-1 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
        >
          <option value="ALL">All Priority</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>

        <select
          name="assignee"
          onChange={handleChange}
          className="w-full px-3 py-1 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
        >
          <option value="ALL">All Assignee</option>
          {tasked.map((t) => (
            <option key={t.id} value={t.assigneeId?.name}>
              {t.assigneeId?.name}
            </option>
          ))}
        </select>
      </div>

      <div className="p-2 border-gray-300 border mt-4 rounded-md">
        <table className="w-full">
          <thead className="text-sm text-gray-500">
            <tr>
              <th className="text-left">TITLE</th>
              <th className="text-left">TYPE</th>
              <th className="text-left">PRIORITY</th>
              <th className="text-left">STATUS</th>
              <th className="text-left">ASSIGNEE</th>
              <th className="text-left">DUE DATE</th>
            </tr>
          </thead>

          <tbody>
            {projectes.map((task) => (
              <tr key={task.id} className="border-t  text-sm text-gray-500">
                <td className="py-1">{task.title}</td>
                <td className="py-4">
                  <div
                    className={`flex items-center gap-2 ${
                      typeIcons[task.type]?.color
                    }`}
                  >
                    {(() => {
                      const Icon = typeIcons[task.type]?.icon;
                      return Icon ? <Icon className="w-4 h-4" /> : null;
                    })()}
                    <span>{task.type}</span>
                  </div>
                </td>

                <td className={`py-1 `}>
                  <span
                    className={`${
                      Priority[task.priority]
                    } px-3 py-1 rounded-sm`}
                  >
                    {task.priority}
                  </span>
                </td>
                {/*  */}
                <td className="py-4">
                  {editingTaskId === task._id ? (
                    <select
                      defaultValue={task.status}
                      onChange={(e) =>
                        handleStatusUpdate(task._id, e.target.value)
                      }
                      className="border-0 text-sm"
                      autoFocus
                      onBlur={() => setEditingTaskId(null)}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Completed</option>
                    </select>
                  ) : (
                    <span
                      onClick={() => setEditingTaskId(task._id)}
                      className="cursor-pointer hover:underline"
                    >
                      {task.status.replace("_", " ")}
                    </span>
                  )}
                </td>
                {/*  */}
                <td className="py-1">
                  <div className="flex items-center gap-1">
                    <img
                      className="w-9 h-9 rounded-full"
                      src={task.assigneeId?.image}
                      alt=""
                    />
                    <span className="text-zinc-800">
                      {task.assigneeId?.name}
                    </span>
                  </div>
                </td>
                <td className="py-4 flex items-center gap-1">
                  <Calendar size={16} />
                  {new Date(task.due_date).toDateString() || task.due_date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {projectes.length === 0 && (
          <div className="text-sm py-4 w-full text-gray-500 text-center">
            No tasks found for the selected filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskTable;
