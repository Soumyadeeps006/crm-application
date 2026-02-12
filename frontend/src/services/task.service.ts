import api from "./api";
import type {
  Task,
  CreateTaskData,
  UpdateTaskData,
  PaginatedResponse,
  PaginationParams,
} from "../types";

interface TaskFilters extends PaginationParams {
  status?: string;
  priority?: string;
  assignedTo?: string;
  dueDate?: string;
  search?: string;
  entityType?: "contact" | "deal" | "company";
  entityId?: string;
}

export const taskService = {
  /**
   * Get all tasks with optional filters
   */
  getAll: async (params?: TaskFilters): Promise<PaginatedResponse<Task>> => {
    const response = await api.get<PaginatedResponse<Task>>("/tasks", {
      params,
    });
    return response.data;
  },

  /**
   * Get single task by ID
   */
  getById: async (id: string): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Create new task
   */
  create: async (taskData: CreateTaskData): Promise<Task> => {
    const response = await api.post<Task>("/tasks", taskData);
    return response.data;
  },

  /**
   * Update existing task
   */
  update: async (id: string, taskData: UpdateTaskData): Promise<Task> => {
    const response = await api.put<Task>(`/tasks/${id}`, taskData);
    return response.data;
  },

  /**
   * Toggle task completion status
   */
  toggleComplete: async (id: string): Promise<Task> => {
    const response = await api.patch<Task>(`/tasks/${id}/toggle`);
    return response.data;
  },

  /**
   * Delete task
   */
  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },

  /**
   * Bulk delete tasks
   */
  bulkDelete: async (ids: string[]): Promise<void> => {
    await api.post("/tasks/bulk-delete", { ids });
  },

  /**
   * Get tasks by entity (contact, deal, or company)
   */
  getByEntity: async (
    entityType: "contact" | "deal" | "company",
    entityId: string,
  ): Promise<Task[]> => {
    const response = await api.get<Task[]>("/tasks", {
      params: { entityType, entityId, limit: 100 },
    });
    return Array.isArray(response.data)
      ? response.data
      : (response.data as any).data || [];
  },
};
