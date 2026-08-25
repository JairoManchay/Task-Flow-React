import type { Task, TaskInput } from "../types/task";

const STORAGE_KEY = "taskflow:tasks";

function generateId(): string {
  return crypto.randomUUID();
}

function readAll(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getAll(): Task[] {
  return readAll();
}

function create(input: TaskInput): Task {
  const task: Task = {
    ...input,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };

  const tasks = readAll();
  tasks.push(task);
  writeAll(tasks);

  return task;
}

function update(id: string, changes: Partial<TaskInput>): Task | null {
  const tasks = readAll();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) return null;

  const updated: Task = { ...tasks[index], ...changes };
  tasks[index] = updated;
  writeAll(tasks);

  return updated;
}

function remove(id: string): void {
  const tasks = readAll().filter((task) => task.id !== id);
  writeAll(tasks);
}

export const taskStorageService = {
  getAll,
  create,
  update,
  remove,
};
