import { Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "../pages/auth/Login";
import Layout from "../components/auth/Layout";
import Signup from "../pages/auth/Signup";

import Layout_1 from "../components/Dashboard/Nave_Layout/Layout";
import Dashboard from "@/pages/Dashboard/Dashboard";
import Projects from "@/pages/Dashboard/Projects";
import ProjectsDetail from "@/pages/Dashboard/ProjectsDetail";
import Team from "@/pages/Dashboard/Team";

function AppRoutes() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  const Protected = (element) => {
    return isAuthenticated ? element : <Navigate to="/" replace />;
  };

  const Public = (element) => {
    return !isAuthenticated ? element : <Navigate to="/dashboard" replace />;
  };

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={Public(<Login />)} />
        <Route path="/signup" element={Public(<Signup />)} />
      </Route>

      <Route element={<Layout_1 />}>
        <Route path="/dashboard" element={Protected(<Dashboard />)} />
        <Route path="/projects" element={Protected(<Projects />)} />
        <Route
          path="/projectsDetail/:id"
          element={Protected(<ProjectsDetail />)}
        />
        <Route path="/team" element={Protected(<Team />)} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
