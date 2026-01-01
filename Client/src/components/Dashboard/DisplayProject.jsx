import { Calendar, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

function DisplayProject({ projects }) {
  const statusColors = {
    PLANNING: "bg-zinc-200 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-200",
    ACTIVE:
      "bg-emerald-200 text-emerald-800 dark:bg-emerald-500 dark:text-emerald-900",
    ON_HOLD:
      "bg-amber-200 text-amber-800 dark:bg-amber-500 dark:text-amber-900",
    COMPLETED: "bg-blue-200 text-blue-800 dark:bg-blue-500 dark:text-blue-900",
    CANCELLED: "bg-red-200 text-red-800 dark:bg-red-500 dark:text-red-900",
  };

  const [data, setData] = useState([]);

  useEffect(() => {
    if (projects) {
      setData(projects);
    }
  }, [projects]);

  return (
    <div className=" w-full">
      {data.slice(0, 5).map((project) => (
        <div className="p-2">
          <div className="flex justify-between mt-1 border-t p-1">
            <h1>{project.name}</h1>
            <span
              className={`text-xs px-2 py-1 rounded ${
                statusColors[project.status]
              }`}
            >
              {project.status
                .replace("_", " ")
                .replaceAll(/\b\w/g, (c) => c.toUpperCase())}
            </span>
          </div>
          <p className="text-sm text-gray-500">{project.description}</p>
          <div className="flex gap-3 text-gray-500 text-xs  mt-3">
            <div className="flex items-center gap-[3px]">
              {/* <User size={13} /> */}
              {/* <p>{data.members}</p> */}
            </div>
            <div className="flex items-center  gap-[3px]">
              <Calendar size={13} />
              {project.end_date && (
                <p>
                  {new Date(project.end_date).toLocaleDateString(
                    "en-US",
                    "MMM d, yyyy"
                  )}
                </p>
              )}
            </div>
          </div>
          <Progress value={project.progress} className="w-full mt-3" />
        </div>
      ))}
    </div>
  );
}

export default DisplayProject;
