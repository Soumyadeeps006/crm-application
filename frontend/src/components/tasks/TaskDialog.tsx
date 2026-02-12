import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import TaskForm from "./TaskForm";
import type { Task, CreateTaskData, UpdateTaskData } from "../../types";

interface TaskDialogProps {
  open: boolean;
  task?: Task;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateTaskData | UpdateTaskData) => Promise<void>;
}

export default function TaskDialog({
  open,
  task,
  onOpenChange,
  onSubmit,
}: TaskDialogProps) {
  const handleSubmit = async (data: CreateTaskData | UpdateTaskData) => {
    await onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{task ? "Edit Task" : "Add New Task"}</DialogTitle>
          <DialogDescription>
            {task
              ? "Update task details and track progress."
              : "Create a new task to keep track of your work."}
          </DialogDescription>
        </DialogHeader>

        <TaskForm
          task={task}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
