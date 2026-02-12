import { useState, useEffect, useMemo } from "react";
import { Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import SearchInput from "../../components/shared/SearchInput";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import Loading from "../../components/shared/Loading";
import TaskList from "../../components/tasks/TaskList";
import TaskFilters from "../../components/tasks/TaskFilters";
import TaskDialog from "../../components/tasks/TaskDialog";
import { taskService } from "../../services/task.service";
import { useToast } from "../../hooks/use-toast";
import type { Task, CreateTaskData, UpdateTaskData } from "../../types";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<{
    status?: string;
    priority?: string;
  }>({});
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const { toast } = useToast();

  // Load tasks
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await taskService.getAll({ limit: 100 });
      setTasks(response.data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load tasks",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
          task.title.toLowerCase().includes(searchLower) ||
          task.description?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Status filter
      if (filters.status && task.status !== filters.status) {
        return false;
      }

      // Priority filter
      if (filters.priority && task.priority !== filters.priority) {
        return false;
      }

      return true;
    });
  }, [tasks, searchTerm, filters]);

  const handleAddTask = () => {
    setSelectedTask(undefined);
    setDialogOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setDialogOpen(true);
  };

  const handleDeleteTask = (task: Task) => {
    setTaskToDelete(task);
    setDeleteDialogOpen(true);
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      const updatedTask = await taskService.toggleComplete(task.id);
      setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
      toast({
        title: "Success",
        description:
          updatedTask.status === "completed"
            ? "Task marked as complete"
            : "Task marked as incomplete",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    }
  };

  const handleSubmitTask = async (data: CreateTaskData | UpdateTaskData) => {
    try {
      if (selectedTask) {
        // Update existing task
        const updatedTask = await taskService.update(selectedTask.id, data);
        setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
        toast({
          title: "Success",
          description: "Task updated successfully",
        });
      } else {
        // Create new task
        const newTask = await taskService.create(data);
        setTasks([newTask, ...tasks]);
        toast({
          title: "Success",
          description: "Task created successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: selectedTask
          ? "Failed to update task"
          : "Failed to create task",
        variant: "destructive",
      });
      throw error;
    }
  };

  const confirmDelete = async () => {
    if (!taskToDelete) return;

    try {
      await taskService.delete(taskToDelete.id);
      setTasks(tasks.filter((t) => t.id !== taskToDelete.id));
      toast({
        title: "Success",
        description: "Task deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    } finally {
      setDeleteDialogOpen(false);
      setTaskToDelete(null);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tasks</h1>
          <p className="text-muted-foreground mt-1">
            Manage your tasks and stay organized
          </p>
        </div>
        <Button onClick={handleAddTask}>
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search tasks..."
          />
        </div>
        <TaskFilters filters={filters} onFilterChange={setFilters} />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 border rounded-lg">
          <div className="text-sm text-muted-foreground">Total Tasks</div>
          <div className="text-2xl font-bold">{tasks.length}</div>
        </div>
        <div className="p-4 border rounded-lg">
          <div className="text-sm text-muted-foreground">Pending</div>
          <div className="text-2xl font-bold">
            {tasks.filter((t) => t.status === "pending").length}
          </div>
        </div>
        <div className="p-4 border rounded-lg">
          <div className="text-sm text-muted-foreground">In Progress</div>
          <div className="text-2xl font-bold">
            {tasks.filter((t) => t.status === "in-progress").length}
          </div>
        </div>
        <div className="p-4 border rounded-lg">
          <div className="text-sm text-muted-foreground">Completed</div>
          <div className="text-2xl font-bold text-green-600">
            {tasks.filter((t) => t.status === "completed").length}
          </div>
        </div>
      </div>

      {/* Task List */}
      <TaskList
        tasks={filteredTasks}
        onToggleComplete={handleToggleComplete}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
      />

      {/* Task Dialog */}
      <TaskDialog
        open={dialogOpen}
        task={selectedTask}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmitTask}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Task"
        description={`Are you sure you want to delete "${taskToDelete?.title}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteDialogOpen(false);
          setTaskToDelete(null);
        }}
      />
    </div>
  );
}
