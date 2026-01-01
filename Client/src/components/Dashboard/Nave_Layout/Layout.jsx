import {
  FolderOpenIcon,
  LayoutDashboardIcon,
  Settings,
  UsersIcon,
} from "lucide-react";
import React from "react";

import Sidebar from "./Sidebar";
import Navebar from "./Navebar";
import { Outlet } from "react-router-dom";

function Layout_1() {
  const sidebarLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboardIcon size={16} />,
    },
    { name: "Project", path: "/projects", icon: <FolderOpenIcon size={16} /> },
    { name: "Team", path: "/team", icon: <UsersIcon size={16} /> },
    { name: "Settings", path: "/chat", icon: <Settings size={16} /> },
  ];

  return (
    <>
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar sidebarLinks={sidebarLinks} />

        {/* Main Content */}
        <div className="flex flex-col flex-1">
          <Navebar />
          <div className="flex-1 p-9 overflow-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Layout_1;
