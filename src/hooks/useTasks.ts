import { useCallback, useEffect, useMemo, useState } from "react";
import type { Task, TaskFilters, TaskInput } from "../types/task";
import { taskStorageService } from "../services/taskStorageService";
import { computeStats, filterTasks } from "../utils/taskUtils";

const initialFilters: TaskFilters = {
  search: "",
  status: "all",
  priority: "all",
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<TaskFilters>(initialFilters);

  useEffect(() => {
    setTasks(taskStorageService.getAll());
  }, []);

  const addTask = useCallback((input: TaskInput) => {
    const task = taskStorageService.create(input);
    setTasks((prev) => [...prev, task]);
  }, []);

  const editTask = useCallback((id: string, changes: Partial<TaskInput>) => {
    const updated = taskStorageService.update(id, changes);
    if (!updated) return;
    setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)));
  }, []);

  const deleteTask = useCallback((id: string) => {
    taskStorageService.remove(id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleComplete = useCallback(
    (id: string) => {
      const task = tasks.find((item) => item.id === id);
      if (!task) return;
      const nextStatus = task.status === "completed" ? "pending" : "completed";
      editTask(id, { status: nextStatus });
    },
    [tasks, editTask],
  );

  const filteredTasks = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);
  const stats = useMemo(() => computeStats(tasks), [tasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    stats,
    filters,
    setFilters,
    addTask,
    editTask,
    deleteTask,
    toggleComplete,
  };
}
