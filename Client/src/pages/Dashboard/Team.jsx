import TaskForm from "@/components/WorkSpace_Form/TaskForm";
import { Activity, Search, Shield, UsersIcon } from "lucide-react";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

function Team() {
  const { currentWorkspace } = useSelector((state) => state.workspace);

  const [inputValue, setInputValue] = React.useState("");

  const members = currentWorkspace?.members || [];
  const projects = currentWorkspace?.projects || [];

  console.log("members", members);

  const totalTasks = projects.reduce(
    (acc, p) => acc + (p.tasks?.length || 0),
    0
  );

  const filteredMembers = members.filter((m) => {
    return m?.name.toLowerCase().includes(inputValue.toLowerCase());
  });

  console.log("filteredMembers", filteredMembers);

  const data = [
    {
      title: "Team Members",
      icon: <UsersIcon size={16} />,
      value: members.length,
      bg: "bg-green-100",
    },
    {
      title: "Active Projects",
      icon: <Activity size={16} />,
      value: projects.length,
      bg: "bg-blue-100",
    },
    {
      title: "Total Tasks",
      icon: <Shield size={16} />,
      value: totalTasks,
      bg: "bg-red-100",
    },
  ];

  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-xl font-semibold">Team</h1>
        <TaskForm />
      </div>
      <p className="text-zinc-600 text-sm">
        Manage team members and their contributions
      </p>

      <div className="flex flex-wrap gap-5 mt-6">
        {data.map((item) => (
          <div
            key={item.title}
            className="border border-zinc-200 w-61 p-3 rounded-md"
          >
            <div className="flex justify-between">
              <h1 className="text-sm font-semibold">{item.title}</h1>
              <div className={`${item.bg} p-3 rounded-md text-zinc-600`}>
                {item.icon}
              </div>
            </div>
            <p className="text-xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="flex mt-4 items-center  text-sm bg-white h-9 border pl-2 rounded border-gray-500/30 w-1/3 max-w-md">
        <Search className="text-[#D1D5DC]" />
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="px-2 w-full h-full outline-none text-gray-500 bg-transparent"
          type="text"
          placeholder="Search team members..."
        />
      </div>

      <div className="flex flex-wrap gap-5 mt-4">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="border border-zinc-200 w-61 p-3 rounded-md"
          >
            <div className="flex items-center gap-3 ">
              <img
                className="w-8 h-8 rounded-full"
                src={member?.image}
                alt="userImage1"
              />
              <h1 className="text-sm">{member?.name}</h1>
            </div>
            <h1 className="text-sm  text-zinc-600 ">{member?.email}</h1>
            <p className="text-sm text-zinc-600 ">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
