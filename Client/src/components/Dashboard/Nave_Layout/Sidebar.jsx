import React from "react";
import { NavLink } from "react-router-dom";
import Workspace from "./Workspace";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, SquareCheckBig } from "lucide-react";
import { useSelector } from "react-redux";
import { useGetProjectsByWorkspaceQuery } from "@/features/services/createproject";

function Sidebar({ sidebarLinks }) {
  const { currentWorkspace } = useSelector((state) => state.workspace);
  const { user } = useSelector((state) => state.auth);

  const workspaceId = currentWorkspace?._id;

  const { data: projects = [] } = useGetProjectsByWorkspaceQuery(workspaceId, {
    skip: !workspaceId,
  });

  const tasks =
    projects
      ?.flatMap((project) => project?.tasks || [])
      ?.filter((task) => task?.assigneeId === user?._id) || [];

  // console.log("ww2222", tasks);

  const Status = {
    IN_PROGRESS: "bg-yellow-400 text-yellow-800",
    DONE: "bg-green-400 text-green-800",
    CANCELLED: "bg-red-400 text-red-800",
    ON_HOLD: "bg-amber-400 text-amber-800",
  };

  return (
    <div className="md:w-64 w-16 border-r border-gray-300 pt-4 flex flex-col text-base transition-all duration-300 bg-white">
      <Workspace />

      {sidebarLinks.map((item) => (
        <div className="px-3" key={item.name}>
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-4 text-gray-800 cursor-pointer rounded transition-all ${
                isActive ? "bg-gray-100" : "hover:bg-gray-50"
              }`
            }
          >
            {item.icon}
            <p className="md:block hidden text-sm">{item.name}</p>
          </NavLink>
        </div>
      ))}

      {tasks.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center justify-between px-7 mt-6 py-2">
            <div className="flex items-center gap-2">
              <SquareCheckBig size={16} className="text-gray-400" />
              <p className="text-sm text-gray-500">My Tasks</p>

              <span className="bg-gray-300 px-1 text-xs rounded-sm">
                {tasks.length}
              </span>
            </div>

            <ChevronDown size={16} className="text-gray-400" />
          </DropdownMenuTrigger>

          <DropdownMenuContent className="bg-white border-0 shadow-none w-60">
            {tasks.slice(0, 6).map((task) => (
              <DropdownMenuItem key={task._id}>
                <span
                  className={`inline-block h-2 w-2 ${
                    Status[task.status]
                  } rounded-full`}
                ></span>
                <div className="ml-2">
                  <p className="text-xs">{task.title}</p>
                  <p className="text-[11px] text-gray-400">
                    {task.status?.split("_").join(" ")}
                  </p>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

export default Sidebar;
