import React, { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import Workspace from "./Workspace";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, SquareCheckBig } from "lucide-react";
import { useSelector } from "react-redux";

function Sidebar({ sidebarLinks }) {
  const { currentWorkspace } = useSelector((state) => state.workspace);

  const getTask = currentWorkspace?.projects.flatMap((p) => p.tasks);
  const task = getTask?.filter((t) => t.assigneeId === "user_1").length;

  const Status = {
    IN_PROGRESS: "bg-yellow-400 text-yellow-800",
    COMPLETED: "bg-green-400 text-green-800",
    CANCELLED: "bg-red-400 text-red-800",
    ON_HOLD: "bg-amber-400 text-amber-800",
  };

  return (
    <div className="md:w-64 w-16 border-r border-gray-300 pt-4 flex flex-col text-base transition-all duration-300 bg-white">
      <Workspace />
      {sidebarLinks.map((item, index) => (
        <div className="px-3">
          <NavLink
            to={item.path}
            key={item.name}
            className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-4 text-gray-800  cursor-pointer rounded transition-all  ${
                isActive ? "bg-gray-100 " : "hover:bg-gray-50"
              }`
            }
          >
            {item.icon}
            <p className="md:block hidden text-center text-sm">{item.name}</p>
          </NavLink>
        </div>
      ))}

      <DropdownMenu>
        {getTask?.length > 0 && (
          <>
            <DropdownMenuTrigger className="flex items-center  justify-between px-7 mt-6 py-2">
              <div className="flex items-center gap-2">
                <SquareCheckBig size={16} className="text-gray-400" />
                <p className="text-sm text-gray-500">My Tasks</p>

                <span className="bg-gray-300 px-1 text-xs rounded-sm">
                  {task}
                </span>
              </div>

              <ChevronDown size={16} className="text-gray-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-White  border-0 shadow-none w-60">
              {getTask.slice(0, 5).map((t) => (
                <DropdownMenuItem key={t.id}>
                  <span
                    className={`inline-block h-2 w-2 ${
                      Status[t.status]
                    } rounded-full`}
                  ></span>
                  <div>
                    <p className="text-xs">{t.title}</p>
                    <p className="text-[11px] text-gray-400">
                      {t?.status?.split("_").join(" ")}
                    </p>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </>
        )}
      </DropdownMenu>
    </div>
  );
}

export default Sidebar;
