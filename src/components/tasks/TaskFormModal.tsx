import type { Task, TaskInput } from "../../types/task";
import { Modal } from "../ui/Modal";
import { TaskForm } from "./TaskForm";

interface TaskFormModalProps {
  isOpen: boolean;
  taskToEdit?: Task;
  onClose: () => void;
  onSubmit: (input: TaskInput) => void;
}

export function TaskFormModal({ isOpen, taskToEdit, onClose, onSubmit }: TaskFormModalProps) {
  function handleSubmit(input: TaskInput) {
    onSubmit(input);
    onClose();
  }

  return (
    <Modal title={taskToEdit ? "Editar tarea" : "Nueva tarea"} isOpen={isOpen} onClose={onClose}>
      <TaskForm initialTask={taskToEdit} onSubmit={handleSubmit} onCancel={onClose} />
    </Modal>
  );
}
