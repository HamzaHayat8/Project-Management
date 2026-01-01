import React, { useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import CreateOrganizationModal from "../../WorkSpace_Form/WorkSpace_Form";

import { useSelector, useDispatch } from "react-redux";
import { setCurrentWorkspace } from "../../../features/workspaceSlice";
import { useGetworkSpaceQuery } from "@/features/services/workspace";

function Workspace() {
  const { data: workspaceList = [], isLoading } = useGetworkSpaceQuery();

  const dispatch = useDispatch();
  const { currentWorkspace } = useSelector((state) => state.workspace);

  const selectedWorkspace = currentWorkspace || workspaceList[0];

  // Set default workspace when data loads
  useEffect(() => {
    if (!currentWorkspace && workspaceList.length > 0) {
      dispatch(setCurrentWorkspace(workspaceList[0]));
    }
  }, [workspaceList, currentWorkspace, dispatch]);

  if (isLoading) {
    return <div className="p-4 text-sm text-gray-500">Loading workspaces…</div>;
  }

  return (
    <div className="border-b border-gray-300 p-4 mb-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="hover:bg-gray-100 justify-between items-center p-1 flex cursor-pointer rounded-md">
            <div className="w-8 h-8 overflow-hidden rounded-sm">
              <img
                className="w-full h-full object-cover"
                src={selectedWorkspace?.image_url || "/default-workspace.png"}
                alt={selectedWorkspace?.name}
              />
            </div>

            <div className="flex flex-col flex-1 ml-2">
              <p className="text-sm font-semibold">{selectedWorkspace?.name}</p>
              <p className="text-sm text-gray-500">
                {workspaceList.length} Workspaces
              </p>
            </div>

            <ChevronDown size={20} className="text-gray-500" />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel className="text-gray-500">
            WORKSPACES
          </DropdownMenuLabel>

          {workspaceList.map((option) => (
            <DropdownMenuCheckboxItem
              key={option._id}
              checked={selectedWorkspace?._id === option._id}
              onCheckedChange={() => dispatch(setCurrentWorkspace(option))}
            >
              <div className="w-8 h-8 overflow-hidden rounded-sm mr-2">
                <img
                  className="w-full h-full object-cover"
                  src={option.image_url || "/default-workspace.png"}
                  alt={option.name}
                />
              </div>

              <div className="flex flex-col">
                {option.name}
                <p className="text-zinc-400 text-xs">
                  Members {option.members?.length || 0}
                </p>
              </div>
            </DropdownMenuCheckboxItem>
          ))}

          <DropdownMenuSeparator />
          <CreateOrganizationModal />
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default Workspace;
