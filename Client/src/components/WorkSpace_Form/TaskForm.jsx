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
import { useCreateTaskMutation } from "../../features/services/createtasks";
import { toast } from "react-toastify";

const TaskForm = ({ id: projectId, work }) => {
  console.log("member", work);

  const [createTask] = useCreateTaskMutation();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "BUG",
    priority: "MEDIUM",
    assigneeId: "",
    status: "TODO",
    due_date: "",
  });

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { projectId, ...formData };

    if (!payload.assigneeId) delete payload.assigneeId;

    try {
      await createTask(payload).unwrap();

      toast.success("Task created successfully", { autoClose: 2000 });

      // reset form
      setFormData({
        title: "",
        description: "",
        type: "BUG",
        priority: "MEDIUM",
        assigneeId: "",
        status: "TODO",
        due_date: "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-blue-500 hover:bg-blue-600">
          <Plus />
          <span className="ml-2">New Task</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            value={formData.title}
            onChange={onChange}
            placeholder="Title"
            required
            className="w-full border p-2"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={onChange}
            placeholder="Description"
            className="w-full border p-2"
          />

          <select
            className="border p-2  w-57 mr-1"
            name="type"
            value={formData.type}
            onChange={onChange}
          >
            <option value="BUG">Bug</option>
            <option value="FEATURE">Feature</option>
            <option value="TASK">Task</option>
            <option value="IMPROVEMENT">Improvement</option>
            <option value="OTHER">Other</option>
          </select>

          <select
            className="border p-2 w-57"
            name="priority"
            value={formData.priority}
            onChange={onChange}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <select
            className="border p-2  w-57 mr-1"
            name="assigneeId"
            value={formData.assigneeId}
            onChange={onChange}
          >
            <option value="">Select Assignee</option>
            {work?.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>

          <select
            className="border p-2  w-57"
            name="status"
            value={formData.status}
            onChange={onChange}
          >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <div className="flex items-center gap-2">
            {/* <Calendar size={18} /> */}
            <input
              className="border p-2 w-full"
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={onChange}
            />
          </div>

          <Button type="submit" className="bg-blue-500 text-white">
            Create Task
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;
