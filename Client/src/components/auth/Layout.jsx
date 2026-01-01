import { Outlet } from "react-router-dom";
import { asserts } from "../../assets/assets";

function Layout() {
  return (
    <div className="flex h-screen w-full">
      <div className="w-full hidden  md:inline-block">
        <img
          className="h-full w-full object-cover"
          src={asserts.project}
          alt="leftSideImage"
        />
      </div>

      <div className="w-full  flex flex-col items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
