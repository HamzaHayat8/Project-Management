import TaskCard from "@/components/Dashboard/TaskCard";
import TaskForm from "@/components/WorkSpace_Form/TaskForm";
import {
  ArrowLeft,
  Calendar,
  ChartColumn,
  FileStack,
  Settings,
} from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Tasktable from "@/components/ProjectDetail/Tasktable";
import ProjectCalendar from "@/components/ProjectDetail/TaskClendar";
import Analytics from "@/components/ProjectDetail/Analytics";
import TaskSetting from "@/components/ProjectDetail/TaskSetting";

function ProjectsDetail() {
  const statusColors = {
    PLANNING: "bg-zinc-200 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-200",
    ACTIVE:
      "bg-emerald-200 text-emerald-800 dark:bg-emerald-500 dark:text-emerald-900",
    ON_HOLD:
      "bg-amber-200 text-amber-800 dark:bg-amber-500 dark:text-amber-900",
    COMPLETED: "bg-blue-200 text-blue-800 dark:bg-blue-500 dark:text-blue-900",
    CANCELLED: "bg-red-200 text-red-800 dark:bg-red-500 dark:text-red-900",
  };

  const [project, setProject] = React.useState({});
  const [tasks, setTasks] = React.useState([]);

  // console.log("eee11111", project);

  const navegate = useNavigate();
  const { currentWorkspace } = useSelector((state) => state.workspace);
  // console.log("currentWorkspac111e", currentWorkspace);
  const { id } = useParams();

  React.useEffect(() => {
    if (currentWorkspace) {
      const Allproject = currentWorkspace?.projects.find((p) => p._id === id);
      setProject(Allproject);
      setTasks(Allproject?.tasks);
    }
  }, [currentWorkspace]);

  const work = currentWorkspace?.members;

  return (
    <div className="">
      <div className="flex justify-between">
        <div className="flex gap-3">
          <span
            onClick={() => navegate(-1)}
            className="px-1 py-1 rounded-md  cursor-pointer  "
          >
            <ArrowLeft size={16} className="text-gray-600" />
          </span>
          <h1>{project?.name}</h1>

          <span
            className={`text-xs px-2 py-1 h-6 rounded ${
              statusColors[project?.status]
            }`}
          >
            {project?.status}
          </span>
        </div>
        <TaskForm work={work} id={id} />
      </div>
      <TaskCard project={project} work={work} />

      <Tabs defaultValue="tasks" className=" mt-2">
        <TabsList>
          <TabsTrigger value="tasks">
            <FileStack size={16} /> Tasks
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <Calendar size={16} /> Calendar
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <ChartColumn size={16} /> Analytics
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings size={16} /> Settings
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tasks">
          <Tasktable project={project} />
        </TabsContent>
        <TabsContent value="calendar">
          <ProjectCalendar tasks={tasks} />
        </TabsContent>
        <TabsContent value="analytics">
          <Analytics tasks={tasks} project={project} work={work} />
        </TabsContent>
        <TabsContent value="settings">
          <TaskSetting project={project} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ProjectsDetail;
