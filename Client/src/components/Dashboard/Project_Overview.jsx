import CreateProjectDialog from "@/components/Dashboard/CreateProject";
import { ArrowRight, FolderOpenIcon } from "lucide-react";
import { Link } from "react-router-dom";
import DisplayProject from "./DisplayProject";

function Project_Overview({ projects, currentWorkspace }) {
  return (
    <div className="w-170 border mt-4  border-gray-300 rounded-sm">
      <div className="flex justify-between items-center p-3">
        <h1>Project Overview</h1>
        <Link className="flex items-center gap-2" to="/projects">
          View All
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="flex flex-col justify-center items-center">
        {projects.length === 0 ? (
          <div className="flex items-center  flex-col p-2">
            <span className="p-4 bg-gray-300 rounded-full">
              <FolderOpenIcon className="text-gray-600" size={32} />
            </span>
            <p className="text-gray-500 mt-1 mb-3">No projects yet</p>
            <CreateProjectDialog currentWorkspace={currentWorkspace} />
          </div>
        ) : (
          <DisplayProject projects={projects} />
        )}
      </div>
    </div>
  );
}

export default Project_Overview;
