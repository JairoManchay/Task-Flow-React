import { useState } from "react";
import { Plus } from "lucide-react";
import { useTasks } from "../hooks/useTasks";
import { StatsGrid } from "../components/stats/StatsGrid";
import { TaskFilters } from "../components/tasks/TaskFilters";
import { TaskList } from "../components/tasks/TaskList";
import { TaskFormModal } from "../components/tasks/TaskFormModal";
import { Button } from "../components/ui/Button";
import type { Task } from "../types/task";

export function Dashboard() {
  const { tasks, stats, filters, setFilters, addTask, editTask, deleteTask, toggleComplete } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined);

  function handleOpenCreate() {
    setTaskToEdit(undefined);
    setIsModalOpen(true);
  }

  function handleOpenEdit(task: Task) {
    setTaskToEdit(task);
    setIsModalOpen(true);
  }

  function handleSubmit(input: Parameters<typeof addTask>[0]) {
    if (taskToEdit) {
      editTask(taskToEdit.id, input);
    } else {
      addTask(input);
    }
  }

  function handleDelete(id: string) {
    const confirmed = window.confirm("¿Seguro que quieres eliminar esta tarea?");
    if (confirmed) deleteTask(id);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Gestiona tus tareas de forma simple y ordenada</p>
        </div>

        <Button onClick={handleOpenCreate}>
          <Plus size={16} />
          Nueva tarea
        </Button>
      </div>

      <StatsGrid stats={stats} />

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <TaskFilters filters={filters} onChange={setFilters} />
      </div>

      <TaskList
        tasks={tasks}
        onToggleComplete={toggleComplete}
        onEdit={handleOpenEdit}
        onDelete={handleDelete}
      />

      <TaskFormModal
        isOpen={isModalOpen}
        taskToEdit={taskToEdit}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
