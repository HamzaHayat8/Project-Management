import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/features/authSlice";
import { useNavigate } from "react-router-dom";
import { useLogoutMutation } from "@/features/services/login";
import { toast } from "react-toastify";

function Navebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const [logoutUser] = useLogoutMutation();

  const logouts = async () => {
    try {
      await logoutUser().unwrap();

      dispatch(logout());
      navigate("/");
      toast.success("Logout successful", {
        autoClose: 2000,
        position: "bottom-right",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-4 bg-white">
      <div className="flex items-center text-sm bg-white h-9 border pl-2 rounded border-gray-500/30 w-1/3 max-w-md">
        <Search className="text-[#D1D5DC]" />
        <input
          className="px-2 w-full h-full outline-none text-gray-500 bg-transparent"
          type="email"
          placeholder="Search project and tasks..."
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="mr-8 cursor-pointer">
          <img
            src={
              user?.image ||
              "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
            }
            className="w-8 h-8 rounded-full"
            alt="User"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>

          {/* Fixed */}
          <DropdownMenuItem onClick={logouts}>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default Navebar;
