import {
  MoreVertical,
  Calendar,
  User,
  Circle,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import type { Task } from "../../types";
import { formatDate } from "../../lib/utils";
import { cn } from "../../lib/utils";

interface TaskItemProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const PRIORITY_CONFIG = {
  low: { color: "bg-gray-100 text-gray-700", icon: Circle },
  medium: { color: "bg-blue-100 text-blue-700", icon: Circle },
  high: { color: "bg-red-100 text-red-700", icon: Circle },
};

const STATUS_CONFIG = {
  pending: { color: "bg-yellow-100 text-yellow-700", label: "Pending" },
  "in-progress": { color: "bg-blue-100 text-blue-700", label: "In Progress" },
  completed: { color: "bg-green-100 text-green-700", label: "Completed" },
};

export default function TaskItem({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const isCompleted = task.status === "completed";
  const isOverdue =
    task.dueDate && new Date(task.dueDate) < new Date() && !isCompleted;

  const priorityConfig =
    PRIORITY_CONFIG[task.priority as keyof typeof PRIORITY_CONFIG] ||
    PRIORITY_CONFIG.medium;
  const statusConfig =
    STATUS_CONFIG[task.status as keyof typeof STATUS_CONFIG] ||
    STATUS_CONFIG.pending;

  return (
    <div
      className={cn(
        "flex items-start gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors",
        isCompleted && "opacity-60",
      )}
    >
      {/* Checkbox */}
      <div className="pt-1">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => onToggleComplete(task)}
          className="h-5 w-5"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-2">
        {/* Title */}
        <h4
          className={cn(
            "font-medium text-sm",
            isCompleted && "line-through text-muted-foreground",
          )}
        >
          {task.title}
        </h4>

        {/* Description */}
        {task.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Priority */}
          <Badge className={priorityConfig.color} variant="secondary">
            {task.priority}
          </Badge>

          {/* Status */}
          <Badge className={statusConfig.color} variant="secondary">
            {statusConfig.label}
          </Badge>

          {/* Due Date */}
          {task.dueDate && (
            <div
              className={cn(
                "flex items-center gap-1",
                isOverdue
                  ? "text-destructive font-medium"
                  : "text-muted-foreground",
              )}
            >
              <Calendar className="h-3 w-3" />
              <span>{formatDate(task.dueDate)}</span>
              {isOverdue && <span className="font-semibold">(Overdue)</span>}
            </div>
          )}

          {/* Assigned To */}
          {task.assignedTo && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <User className="h-3 w-3" />
              <span>{task.assignedTo.name}</span>
            </div>
          )}

          {/* Related Entity */}
          {task.relatedTo && (
            <Badge variant="outline" className="text-xs">
              {task.relatedTo.type === "contact" && "👤"}
              {task.relatedTo.type === "deal" && "💼"}
              {task.relatedTo.type === "company" && "🏢"} {task.relatedTo.name}
            </Badge>
          )}
        </div>
      </div>

      {/* Actions */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onEdit(task)}>
            Edit Task
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onToggleComplete(task)}>
            {isCompleted ? "Mark as Incomplete" : "Mark as Complete"}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onDelete(task)}
            className="text-destructive"
          >
            Delete Task
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
