import CreateProjectDialog from "@/components/Dashboard/CreateProject";
import React from "react";
import Cards from "../../components/Dashboard/Cards";
import Project_Overview from "../../components/Dashboard/Project_Overview";
import Recent_Activity from "../../components/Dashboard/Recent_Activity";
import TasksSummary from "@/components/Dashboard/TasksSummary";
import { useSelector } from "react-redux";
import { useGetProjectsByWorkspaceQuery } from "@/features/services/createproject";

function Dashboard() {
  const { currentWorkspace } = useSelector((state) => state.workspace);
  const { user } = useSelector((state) => state.auth);

  const { data: projects = [], isLoading } = useGetProjectsByWorkspaceQuery(
    currentWorkspace?._id,
    {
      skip: !currentWorkspace?._id,
    }
  );

  return (
    <div>
      <div className="flex p-1 justify-between items-center">
        <div>
          <h1 className="font-bold text-2xl">Welcome back, {user.name}</h1>
          <p className="text-sm text-gray-500">
            Here's what's happening with your projects today
          </p>
        </div>

        <CreateProjectDialog currentWorkspace={currentWorkspace} />
      </div>

      <Cards projects={projects} user={user} />

      {isLoading ? (
        <p className="mt-4 text-sm text-gray-500">Loading projects...</p>
      ) : (
        <div className="mt-5 flex justify-between">
          <div className="py-1">
            <Project_Overview
              currentWorkspace={currentWorkspace}
              projects={projects}
            />
            <Recent_Activity projects={projects} />
          </div>

          <TasksSummary projects={projects} user={user} />
        </div>
      )}
    </div>
  );
}

export default Dashboard;
