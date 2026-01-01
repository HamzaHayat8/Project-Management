import CreateProjectDialog from "@/components/Dashboard/CreateProject";
import ProjectCards from "@/components/Dashboard/ProjectCards";
import { useGetProjectsByWorkspaceQuery } from "@/features/services/createproject";
import { FolderOpenIcon, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function Projects() {
  const [inputValue, setInputValue] = React.useState("");
  const [filters, setFilters] = useState({
    status: "ALL",
    priority: "ALL",
  });

  const { currentWorkspace } = useSelector((state) => state.workspace);

  const { data: projectss = [], isLoading } = useGetProjectsByWorkspaceQuery(
    currentWorkspace?._id,
    {
      skip: !currentWorkspace?._id,
    }
  );

  if (isLoading) {
    return (
      <div className="mt-4 text-sm text-gray-500">Loading projects...</div>
    );
  }

  const [projects, setProjects] = React.useState(projectss);

  const filterdata = () => {
    let filteredProjects = currentWorkspace?.projects || [];

    if (filters.status !== "ALL") {
      filteredProjects = filteredProjects.filter(
        (p) => p.status === filters.status
      );
    }

    if (filters.priority !== "ALL") {
      filteredProjects = filteredProjects.filter(
        (p) => p.priority === filters.priority
      );
    }

    if (inputValue !== "") {
      filteredProjects = filteredProjects.filter((p) =>
        p.name.toLowerCase().includes(inputValue.toLowerCase())
      );
    }

    setProjects(filteredProjects);
  };

  useEffect(() => {
    filterdata();
  }, [filters, inputValue]);

  return (
    <div>
      <div className="flex p-1 justify-between items-center">
        <div>
          <h1 className="font-bold text-2xl">Projects</h1>
          <p className="text-sm text-gray-500">
            Manage and track your projects
          </p>
        </div>
        <CreateProjectDialog currentWorkspace={currentWorkspace} />
      </div>
      <div className="flex items-center gap-3 mt-3 ">
        <div className="flex items-center  text-sm bg-white h-9 border pl-2 rounded border-gray-500/30 w-1/3 max-w-md">
          <Search className="text-[#D1D5DC]" />
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="px-2 w-full h-full outline-none text-gray-500 bg-transparent"
            type="email"
            placeholder="Search project and tasks..."
          />
        </div>
        {/*  */}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-3 py-2 rounded border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white text-sm"
        >
          <option value="ALL">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="PLANNING">Planning</option>
          <option value="COMPLETED">Completed</option>
          <option value="ON_HOLD">On Hold</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        {/*  */}
        <select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          className="px-3 py-2 rounded border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white text-sm"
        >
          <option value="ALL">All Priority</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>
      </div>

      {projects.length === 0 ? (
        <div className="w-full flex flex-col items-center justify-center   mt-2 h-85">
          <span className="p-4 bg-gray-300 rounded-full">
            <FolderOpenIcon className="text-gray-600" size={62} />
          </span>
          <p className="t mt-1 mb-3">No projects yet</p>
          <p className="text-gray-500 mt-1 mb-3">
            Create your first project to get started
          </p>
          <CreateProjectDialog currentWorkspace={currentWorkspace} />
        </div>
      ) : (
        <ProjectCards projects={projects} />
      )}
    </div>
  );
}

export default Projects;
