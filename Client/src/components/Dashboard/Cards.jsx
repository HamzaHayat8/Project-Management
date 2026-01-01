import {
  AlertTriangle,
  CheckCircle,
  FolderOpenIcon,
  UsersIcon,
} from "lucide-react";
import React, { useEffect } from "react";
import { dummyUsers } from "../../assets/assets";
import { isBefore } from "date-fns";

function Cards({ projects }) {
  const [card, setCard] = React.useState({
    totalProjects: 0,
    completedProjects: 0,
    myTasks: 0,
    overdue: 0,
  });


  useEffect(() => {
    if (projects) {
      setCard({
        totalProjects: projects.length,
        activeProjects: projects.filter(
          (p) => p.status !== "CANCELLED" && p.status !== "COMPLETED"
        ).length,
        completedProjects: projects.filter((p) => p.status === "COMPLETED")
          .length,
        myTasks: projects.reduce(
          (acc, project) =>
            acc +
            project.tasks.filter((t) => t.assigneeId === dummyUsers[0].id)
              .length,
          0
        ),
        overdue: projects.reduce(
          (acc, project) =>
            acc +
            project.tasks.filter((t) => isBefore(t.due_date, new Date()))
              .length,
          0
        ),
      });
    }
  }, [projects]);

  const data = [
    {
      name: "Total Projects",
      icon: <FolderOpenIcon className="text-[#2B7FFF]" />,
      tasks: card.totalProjects,
      bgColor: "bg-blue-500/10",
      progress: 50,
    },
    {
      name: "Completed Projects",
      icon: <CheckCircle className="text-[#5DD4AC]" />,
      tasks: card.completedProjects,
      bgColor: "bg-emerald-500/10",
      progress: 75,
    },
    {
      name: "My Tasks",
      icon: <UsersIcon className="text-[#AD46FF]" />,
      tasks: card.myTasks,
      bgColor: "bg-purple-500/10",
      progress: 60,
    },
    {
      name: "Overdue",
      icon: <AlertTriangle className="text-[#FEA926]" />,
      bgColor: "bg-amber-500/10",
      tasks: card.overdue,
      progress: 60,
    },
  ];

  return (
    <div className="flex justify-between">
      {data.map((item, index) => (
        <div key={index} className="w-60 h-28 border mt-5 rounded-md p-3">
          <div className="flex justify-between items-center">
            <h1 className="text-sm text-gray-500 font-semibold">{item.name}</h1>
            <span
              className={`${item.bgColor} w-9 h-9 rounded-md flex items-center justify-center`}
            >
              {item.icon}
            </span>
          </div>
          <p className="font-bold text-2xl">{item.tasks}</p>
          {/* <p>Progress: {item.progress}%</p> */}
        </div>
      ))}
    </div>
  );
}

export default Cards;
