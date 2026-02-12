import { Response } from 'express';
import { TaskService } from '../services/task.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const taskService = new TaskService();

export class TaskController {
  async createTask(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const task = await taskService.createTask(req.body, userId);
      return successResponse(res, task, 'Task created successfully', 201);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getTasks(req: AuthRequest, res: Response) {
    try {
      const {
        page,
        limit,
        search,
        status,
        priority,
        contactId,
        companyId,
        dealId,
        overdue,
      } = req.query;

      const result = await taskService.getTasks({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        search: search as string,
        status: status as string,
        priority: priority as string,
        contactId: contactId as string,
        companyId: companyId as string,
        dealId: dealId as string,
        overdue: overdue === 'true',
      });

      return successResponse(res, result, 'Tasks retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getTaskById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const task = await taskService.getTaskById(id);
      return successResponse(res, task, 'Task retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async updateTask(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const task = await taskService.updateTask(id, req.body, userId);
      return successResponse(res, task, 'Task updated successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteTask(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await taskService.deleteTask(id, userId);
      return successResponse(res, result, 'Task deleted successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getTaskStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const stats = await taskService.getTaskStats(userId);
      return successResponse(
        res,
        stats,
        'Task statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
