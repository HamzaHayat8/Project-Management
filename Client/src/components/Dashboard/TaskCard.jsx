import { Zap } from "lucide-react";
import React, { useEffect } from "react";

function TaskCard({ tasked, work }) {
  const [tasks, setTasks] = React.useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    teamMembers: 0,
  });

  useEffect(() => {
    if (tasked) {
      setTasks({
        total: tasked?.length,
        completed: tasked?.filter((t) => t.status === "DONE").length,
        inProgress: tasked?.filter((t) => t.status === "IN_PROGRESS").length,
        teamMembers: work?.length,
      });
    }
  }, [tasked, work]);

  const data = [
    {
      icon: <Zap size={16} />,
      title: "Total Tasks",
      value: tasks.total,
      bgColor: "text-black",
    },
    {
      icon: <Zap size={16} />,
      title: "Completed",
      value: tasks.completed,
      bgColor: "text-green-500",
    },

    {
      icon: <Zap size={16} />,
      title: "In Progres",
      value: tasks.inProgress,
      bgColor: "text-orange-900",
    },
    {
      icon: <Zap size={16} />,
      title: "Team Members",
      value: tasks.teamMembers,
      bgColor: "text-blue-500",
    },
  ];

  return (
    <div className="flex flex-wrap gap-2 justify-between items-center mt-5">
      {data.map((item, index) => (
        <div className="w-53 border rounded-sm r p-3 ">
          <div className="flex justify-between items-cente">
            <p className="text-sm text-gray-500">{item.title}</p>
            <div className={`${item.bgColor} `}>{item.icon}</div>
          </div>
          <p className={`${item.bgColor} text-xl font-bold`}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export default TaskCard;
