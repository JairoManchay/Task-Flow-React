import { CheckCircle2, Circle, ListTodo, Loader2 } from "lucide-react";
import type { TaskStats } from "../../types/task";

interface StatsGridProps {
  stats: TaskStats;
}

export function StatsGrid({ stats }: StatsGridProps) {
  const cards = [
    { label: "Total de tareas", value: stats.total, icon: ListTodo, color: "text-indigo-600 bg-indigo-50" },
    { label: "Pendientes", value: stats.pending, icon: Circle, color: "text-gray-600 bg-gray-100" },
    { label: "En progreso", value: stats.inProgress, icon: Loader2, color: "text-blue-600 bg-blue-50" },
    { label: "Completadas", value: stats.completed, icon: CheckCircle2, color: "text-green-600 bg-green-50" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">{label}</span>
            <span className={`rounded-lg p-2 ${color}`}>
              <Icon size={16} />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
      ))}
    </div>
  );
}
