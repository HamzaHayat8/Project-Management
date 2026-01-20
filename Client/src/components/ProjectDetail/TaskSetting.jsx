import { useUpdateProjectMutation } from "@/features/services/createproject";
import React from "react";
import { toast } from "react-toastify";

function TaskSetting({ project }) {
  const [updateProject] = useUpdateProjectMutation();

  const [data, setData] = React.useState({
    name: project?.name,
    description: project?.description,
    status: project?.status,
    priority: project?.priority,
    start_date: new Date(project?.start_date).toISOString().split("T")[0],
    end_date: new Date(project?.end_date).toISOString().split("T")[0],
    progress: project?.progress || 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProject({ projectId: project._id, data }).unwrap();
      toast.success("Project updated successfully", { autoClose: 2000 });
    } catch (err) {
      console.error("Update project failed:", err);
    }
  };

  return (
    <div className=" flex justify-between">
      <div className=" rounded-md px-4 py-2 w-1/2 border">
        <h1 className="font-medium text-xl">Project Details</h1>
        <form className="space-y-4 mt-3">
          <div>
            <label className="block text-sm mb-1">Project Name</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="Enter project name"
              x
              className="w-full px-3 py-2 rounded  border border-zinc-300  mt-1 text-zinc-900  text-sm"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              value={data.description}
              onChange={(e) =>
                setData({ ...data, description: e.target.value })
              }
              placeholder="Describe your project"
              className="w-full px-3 py-2 rounded  border border-zinc-300  mt-1 text-zinc-900 text-sm h-20"
            />
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Status</label>
              <select
                value={data.status}
                onChange={(e) => setData({ ...data, status: e.target.value })}
                className="w-full px-3 py-2 rounded  border border-zinc-300  mt-1 text-zinc-900  text-sm"
              >
                <option value="PLANNING">Planning</option>
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
                <option value="ON_HOLD">On Hold</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Priority</label>
              <select
                value={data.priority}
                onChange={(e) => setData({ ...data, priority: e.target.value })}
                className="w-full px-3 py-2 rounded  border border-zinc-300  mt-1 text-zinc-900  text-sm"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Start Date</label>
              <input
                type="date"
                value={data.start_date}
                onChange={(e) =>
                  setData({ ...data, start_date: e.target.value })
                }
                className="w-full px-3 py-2 rounded  border border-zinc-300  mt-1 text-zinc-900  text-sm"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">End Date</label>
              <input
                type="date"
                value={data.end_date}
                onChange={(e) => setData({ ...data, end_date: e.target.value })}
                //   min={
                //     formData.start_date &&
                //     new Date(formData.start_date).toISOString().split("T")[0]
                //   }
                className="w-full px-3 py-2 rounded  border border-zinc-300  mt-1 text-zinc-900  text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm">Progress {data.progress}%</label>
            <input
              value={data.progress}
              onChange={(e) => setData({ ...data, progress: e.target.value })}
              type="range"
              className="w-full  rounded  border border-zinc-300  mt-1 text-zinc-900  text-sm"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="bg-blue-500 py-2 px-3 w-full rounded-sm text-white"
          >
            Update
          </button>
        </form>
      </div>
      <div className="bg-green-500 w-1/3 px-4 pt-2 border h-71">
        <h1>Team</h1>
      </div>
    </div>
  );
}

export default TaskSetting;
