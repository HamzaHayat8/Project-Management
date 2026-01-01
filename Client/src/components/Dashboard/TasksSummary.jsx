import { isBefore, startOfDay } from "date-fns";
import { AlertTriangle, Clock, User } from "lucide-react";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

function TasksSummary({ projects }) {
  const [tasks, setTasks] = React.useState([]);

  const { user } = useSelector((state) => state.auth);
  // console.log("eeeee", user);

  useEffect(() => {
    if (projects) {
      const allTasks = projects.flatMap((p) => p.tasks);
      setTasks(allTasks);
    }
  }, [projects]);

  const getTask = tasks.filter((t) => t.assigneeId?._id === user._id);
  const progress = getTask.filter((t) => t.status === "IN_PROGRESS");
  const overdue = getTask.filter((t) =>
    isBefore(startOfDay(new Date(t.due_date)), startOfDay(new Date()))
  );


  const data = [
    {
      icon: <User size={16} />,
      title: "My Tasks",
      value: getTask.length,
      bgColor: "bg-green-500/10",
      items: getTask.slice(0, 3),
    },
    {
      icon: <AlertTriangle size={16} />,
      title: "Overdue",
      bgColor: "bg-red-500/10",
      value: overdue.length,
      items: overdue.slice(0, 3),
    },
    {
      icon: <Clock size={16} />,
      title: "In Progress",
      value: progress.length,
      bgColor: "bg-blue-500/10",
      items: progress.slice(0, 3),
    },
  ];

  return (
    <div>
      {data.map((item, index) => (
        <div
          key={index}
          className="w-82 min-h-40 border mt-5 rounded-md flex flex-col justify-between"
        >
          <div className="border-b p-2 flex items-center justify-between">
            <div className="flex gap-2 items-center">
              <span className="bg-gray-200 p-2 rounded-md">{item.icon}</span>
              <h1 className="font-medium">{item.title}</h1>
            </div>
            <span
              className={`${item.bgColor} h-5 text-sm text-center w-5 rounded-full flex items-center justify-center`}
            >
              {item.value}
            </span>
          </div>

          {/* Centered text here */}
          <div className=" p-2 h-full">
            {getTask.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-zinc-400 text-center py-4">
                No {item.title.toLowerCase()}
              </p>
            ) : (
              <div>
                {item?.items?.map((t, index) => (
                  <div className="flex flex-col  bg-gray-100 p-2 mb-1 rounded-sm">
                    <h1 className="text-sm ">{t.title}</h1>
                    <div>
                      <p className="text-xs text-gray-500">{t.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TasksSummary;
