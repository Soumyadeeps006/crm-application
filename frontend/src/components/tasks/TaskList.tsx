import { useMemo } from "react";
import TaskItem from "./TaskItem";
import EmptyState from "../shared/EmptyState";
import type { Task } from "../../types";
import { isToday, isThisWeek, isPast, parseISO } from "../../lib/utils";

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

interface GroupedTasks {
  overdue: Task[];
  today: Task[];
  thisWeek: Task[];
  later: Task[];
  noDueDate: Task[];
}

export default function TaskList({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskListProps) {
  // Group tasks by due date
  const groupedTasks = useMemo(() => {
    const groups: GroupedTasks = {
      overdue: [],
      today: [],
      thisWeek: [],
      later: [],
      noDueDate: [],
    };

    tasks.forEach((task) => {
      if (!task.dueDate) {
        groups.noDueDate.push(task);
        return;
      }

      const dueDate = parseISO(task.dueDate);
      const now = new Date();
      const isCompleted = task.status === "completed";

      if (!isCompleted && isPast(dueDate) && !isToday(dueDate)) {
        groups.overdue.push(task);
      } else if (isToday(dueDate)) {
        groups.today.push(task);
      } else if (isThisWeek(dueDate, { weekStartsOn: 0 })) {
        groups.thisWeek.push(task);
      } else {
        groups.later.push(task);
      }
    });

    return groups;
  }, [tasks]);

  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No tasks found"
        description="Create your first task to get started"
      />
    );
  }

  const TaskGroup = ({
    title,
    tasks,
    variant = "default",
  }: {
    title: string;
    tasks: Task[];
    variant?: "default" | "danger";
  }) => {
    if (tasks.length === 0) return null;

    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <h3
            className={`text-sm font-semibold ${
              variant === "danger" ? "text-destructive" : "text-foreground"
            }`}
          >
            {title}
          </h3>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              variant === "danger"
                ? "bg-destructive/10 text-destructive"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {tasks.length}
          </span>
        </div>
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div>
      <TaskGroup
        title="Overdue"
        tasks={groupedTasks.overdue}
        variant="danger"
      />
      <TaskGroup title="Today" tasks={groupedTasks.today} />
      <TaskGroup title="This Week" tasks={groupedTasks.thisWeek} />
      <TaskGroup title="Later" tasks={groupedTasks.later} />
      <TaskGroup title="No Due Date" tasks={groupedTasks.noDueDate} />
    </div>
  );
}
