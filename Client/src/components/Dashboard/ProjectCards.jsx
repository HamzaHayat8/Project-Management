import React from "react";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

function ProjectCards({ projects }) {
  const statusColors = {
    PLANNING: "bg-zinc-200 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-200",
    ACTIVE:
      "bg-emerald-200 text-emerald-800 dark:bg-emerald-500 dark:text-emerald-900",
    ON_HOLD:
      "bg-amber-200 text-amber-800 dark:bg-amber-500 dark:text-amber-900",
    COMPLETED: "bg-blue-200 text-blue-800 dark:bg-blue-500 dark:text-blue-900",
    CANCELLED: "bg-red-200 text-red-800 dark:bg-red-500 dark:text-red-900",
  };

  return (
    <div className=" p-3 mt-2 flex gap-3 flex-wrap ">
      {projects.map((project) => (
        <Link
          to={`/projectsDetail/${project._id}`}
          className="w-80 rounded-md p-2 border "
        >
          <h1>{project.name}</h1>
          <p className="text-zinc-400 text-sm">
            {project.description.slice(0, 50)}...
          </p>{" "}
          <div className="flex justify-between mt-2">
            <span
              className={`text-xs px-2 py-1 rounded ${
                statusColors[project.status]
              }`}
            >
              {project.status
                .replace("_", " ")
                .replaceAll(/\b\w/g, (c) => c.toUpperCase())}
            </span>
            <p className="text-zinc-400 text-sm">{project.priority} Priority</p>
          </div>
          <Progress value={project.progress} className="w-[60%] mt-3" />
        </Link>
      ))}
    </div>
  );
}

export default ProjectCards;
