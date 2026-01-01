import React, { useEffect, useState } from "react";
import { isBefore, startOfDay } from "date-fns";
import { AlertTriangle, CheckCircle, Clock, Users } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function Analytics({ tasks = [], project = {}, work = [] }) {
  
  const [alltasks, setAlltasks] = useState({
    total: 0,
    completed: 0,
    completionRate: 0,
    inProgress: 0,
    overdue: 0,
    teamMembers: 0,
  });

  useEffect(() => {
    if (project?.tasks?.length) {
      const total = project.tasks.length;

      const completed = project.tasks.filter(
        (t) => t.status === "COMPLETED"
      ).length;

      const inProgress = project.tasks.filter(
        (t) => t.status === "IN_PROGRESS"
      ).length;

      const overdue = project.tasks.filter(
        (t) =>
          isBefore(startOfDay(new Date(t.due_date)), startOfDay(new Date())) &&
          t.status !== "COMPLETED"
      ).length;

      const completionRate =
        total > 0 ? Math.round((completed / total) * 100) : 0;

      setAlltasks({
        total,
        completed,
        completionRate,
        inProgress,
        overdue,
        teamMembers: work.length,
      });
    }
  }, [project, tasks, work]);

  const taskCards = [
    {
      label: "Completion Rate",
      value: `${alltasks.completionRate}%`,
      color: "text-emerald-600 dark:text-emerald-400",
      icon: (
        <CheckCircle className="size-5 text-emerald-600 dark:text-emerald-400" />
      ),
      bg: "bg-emerald-200 dark:bg-emerald-500/10",
    },
    {
      label: "Active Tasks",
      value: alltasks.inProgress,
      color: "text-blue-600 dark:text-blue-400",
      icon: <Clock className="size-5 text-blue-600 dark:text-blue-400" />,
      bg: "bg-blue-200 dark:bg-blue-500/10",
    },
    {
      label: "Overdue Tasks",
      value: alltasks.overdue,
      color: "text-red-600 dark:text-red-400",
      icon: <AlertTriangle className="size-5 text-red-600 dark:text-red-400" />,
      bg: "bg-red-200 dark:bg-red-500/10",
    },
    {
      label: "Team Size",
      value: alltasks.teamMembers,
      color: "text-purple-600 dark:text-purple-400",
      icon: <Users className="size-5 text-purple-600 dark:text-purple-400" />,
      bg: "bg-purple-200 dark:bg-purple-500/10",
    },
  ];

  const chartData = [
    { name: "Completed", value: alltasks.completed },
    { name: "In Progress", value: alltasks.inProgress },
    { name: "Overdue", value: alltasks.overdue },
  ];

  const typeCounts = tasks.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + 1;
    return acc;
  }, {});

  const types = Object.entries(typeCounts).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-3 justify-between items-center">
        {/* Completed Tasks */}
        {taskCards.map((card, index) => (
          <div key={index} className={`w-56 border rounded-sm p-3`}>
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500">{card.label}</p>
              <span className={`${card.color} ${card.bg} p-2 rounded-md`}>
                {card.icon}
              </span>
            </div>
            <p className={`text-xl font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-3">
        <div className="border border-zinc-300 rounded-lg p-6">
          <h2 className="text-zinc-900 mb-4 font-medium">Tasks by Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="name"
                tick={{ fill: "#52525b", fontSize: 12 }}
                axisLine={{ stroke: "#d4d4d8" }}
              />
              <YAxis
                tick={{ fill: "#52525b", fontSize: 12 }}
                axisLine={{ stroke: "#d4d4d8" }}
              />
              {/* <Tooltip /> */}
              <Bar
                dataKey="value"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
                barSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="border border-zinc-300 rounded-lg p-6">
          <h2 className="text-zinc-900 dark:text-white mb-4 font-medium">
            Tasks by Type
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart width={400} height={300}>
              <Pie
                data={types}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, value }) => `${name}: ${value}`}
              >
                {types.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
