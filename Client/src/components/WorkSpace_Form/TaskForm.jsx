import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Calendar, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { useCreateTaskMutation } from "@/features/services/createtasks";

const TaskForm = ({ id, work }) => {
  const [createTask] = useCreateTaskMutation();

  // console.log("work", work);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "Bug",
    priority: "MEDIUM",
    assigneeId: "",
    status: "To Do",
    due_date: "",
  });

  const onChanges = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { projectId: id, ...formData };

    if (!payload.assigneeId) {
      delete payload.assigneeId;
    }

    const res = await createTask(payload).unwrap();
    console.log(res);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-blue-500 hover:bg-blue-600 ">
          <Plus />
          <span className="ml-2">New Task</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="h-full">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title  */}
          <div>
            <label className="block text-sm ">Title</label>
            <input
              type="text"
              value={formData.title}
              name="title"
              onChange={onChanges}
              placeholder="Task Title"
              className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={onChanges}
              placeholder="Describe your task"
              className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm h-20"
            />
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm ">Type</label>
              <select
                value={formData.type}
                name="type"
                onChange={onChanges}
                className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
              >
                <option value="BUG">Bug</option>
                <option value="FEATURE">Feature</option>
                <option value="TASK">Task</option>
                <option value="IMPROVEMENT">Improvement</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={onChanges}
                className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>

          {/* Assignee */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm ">Assignee</label>
              <select
                name="assigneeId"
                value={formData.assigneeId}
                onChange={onChanges}
                required
              >
                <option value="">Select Assignee</option>
                {work?.map((member) => (
                  <option key={member._id} value={member._id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={onChanges}
                className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm mb-1">Due Date</label>
              <div className="flex items-center space-x-2">
                <Calendar className="w-6 h-6 text-gray-400" />
                <input
                  name="due_date"
                  type="date"
                  value={formData.due_date}
                  onChange={onChanges}
                  min={
                    formData.start_date &&
                    new Date(formData.start_date).toISOString().split("T")[0]
                  }
                  className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2 text-sm">
            <Button
              variant="outline"
              type="button"
              className="px-4 py-2 rounded border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </Button>
            <Button className="px-4 py-2 rounded  bg-blue-500 to-blue-600 text-white dark:text-zinc-200">
              Create
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;
