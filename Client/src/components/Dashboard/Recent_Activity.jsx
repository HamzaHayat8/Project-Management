import {
  Bug,
  Clock,
  GitCommit,
  MessageSquare,
  Square,
  Zap,
} from "lucide-react";
import React, { useState } from "react";

function Recent_Activity({ projects }) {
  const allTasks = projects.map((p) => p.tasks).flat();

  const typeIcons = {
    BUG: { icon: Bug, color: "text-red-600" },
    FEATURE: { icon: Zap, color: "text-blue-600" },
    TASK: { icon: Square, color: "text-green-600" },
    IMPROVEMENT: {
      icon: GitCommit,
      color: "text-purple-600",
    },
    OTHER: { icon: MessageSquare, color: "text-amber-600" },
  };

  const StatusColor = {
    IN_PROGRESS: "bg-yellow-200 text-yellow-800",
    COMPLETED: "bg-green-200 text-green-800",
    CANCELLED: "bg-red-200 text-red-800",
    ON_HOLD: "bg-amber-200 text-amber-800",
  };

  return (
    <div className=" border mt-4  border-gray-300 rounded-sm">
      <div className=" p-3">
        <h1>Recent Activity</h1>
      </div>
      <div className="flex flex-col ">
        {allTasks.length === 0 ? (
          <div className="flex flex-col items-center">
            <span className="p-4 bg-gray-300 rounded-full ">
              <Clock size={32} className="text-gray-600" />
            </span>
            <p className="text-gray-500 mt-1 mb-3">No recent activity</p>
          </div>
        ) : (
          <div>
            {allTasks.map((task) => (
              <div className="flex justify-between mt-1 border-t p-1">
                <div className="flex items-center gap-2">
                  <p
                    className={`${
                      typeIcons[task?.type]?.color
                    } bg-gray-200 p-2 rounded-sm`}
                  >
                    {(() => {
                      const Icon = typeIcons[task.type]?.icon;
                      return Icon ? <Icon className="w-4 h-4" /> : null;
                    })()}
                  </p>
                  <div>
                    <h1 className="text-gray-800 text-sm">{task.title}</h1>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-400">
                        {task.type}
                      </span>

                      {task?.assignee?.name && (
                        <span className="text-[11px] text-gray-400">
                          {task.assignee.name}
                        </span>
                      )}

                      <span className="text-[11px] text-gray-400">
                        {new Date().toLocaleString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "numeric",
                          hour12: true,
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className={`text-xs px-2 py-1 h-6 rounded ${
                    StatusColor[task.status]
                  }`}
                >
                  {task?.status?.split("_").join(" ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Recent_Activity;
