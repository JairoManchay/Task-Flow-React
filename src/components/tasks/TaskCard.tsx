import { Calendar, CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";
import type { Task } from "../../types/task";
import { Badge } from "../ui/Badge";
import {
  PRIORITY_LABELS,
  PRIORITY_STYLES,
  STATUS_LABELS,
  STATUS_STYLES,
  formatDate,
  isOverdue,
} from "../../utils/taskUtils";

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onToggleComplete, onEdit, onDelete }: TaskCardProps) {
  const overdue = isOverdue(task);

  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <button
        onClick={() => onToggleComplete(task.id)}
        aria-label={task.status === "completed" ? "Marcar como pendiente" : "Marcar como completada"}
        className="mt-0.5 shrink-0 text-gray-400 hover:text-indigo-600"
      >
        {task.status === "completed" ? (
          <CheckCircle2 size={22} className="text-green-500" />
        ) : (
          <Circle size={22} />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`truncate text-sm font-semibold text-gray-900 ${
              task.status === "completed" ? "text-gray-400 line-through" : ""
            }`}
          >
            {task.title}
          </h3>

          <div className="flex shrink-0 gap-1">
            <button
              onClick={() => onEdit(task)}
              aria-label="Editar tarea"
              className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-indigo-600"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              aria-label="Eliminar tarea"
              className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        {task.description && (
          <p className="mt-1 line-clamp-2 text-sm text-gray-500">{task.description}</p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge className={STATUS_STYLES[task.status]}>{STATUS_LABELS[task.status]}</Badge>
          <Badge className={PRIORITY_STYLES[task.priority]}>{PRIORITY_LABELS[task.priority]}</Badge>

          {task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 text-xs ${
                overdue ? "font-medium text-red-600" : "text-gray-400"
              }`}
            >
              <Calendar size={13} />
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
