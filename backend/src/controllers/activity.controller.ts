import { Response } from 'express';
import { ActivityService } from '../services/activity.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const activityService = new ActivityService();

export class ActivityController {
  async getActivities(req: AuthRequest, res: Response) {
    try {
      const {
        page,
        limit,
        entityType,
        entityId,
        action,
        contactId,
        companyId,
        dealId,
        taskId,
        startDate,
        endDate,
      } = req.query;

      const result = await activityService.getActivities({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        entityType: entityType as string,
        entityId: entityId as string,
        action: action as string,
        contactId: contactId as string,
        companyId: companyId as string,
        dealId: dealId as string,
        taskId: taskId as string,
        startDate: startDate as string,
        endDate: endDate as string,
      });

      return successResponse(res, result, 'Activities retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getActivityById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const activity = await activityService.getActivityById(id);
      return successResponse(res, activity, 'Activity retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async getActivityStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const stats = await activityService.getActivityStats(userId);
      return successResponse(
        res,
        stats,
        'Activity statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getRecentActivities(req: AuthRequest, res: Response) {
    try {
      const { limit } = req.query;
      const userId = req.user?.userId;

      const activities = await activityService.getRecentActivities(
        limit ? parseInt(limit as string) : 10,
        userId
      );

      return successResponse(
        res,
        activities,
        'Recent activities retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getEntityTimeline(req: AuthRequest, res: Response) {
    try {
      const { entityType, entityId } = req.params;
      const activities = await activityService.getEntityTimeline(
        entityType,
        entityId
      );
      return successResponse(
        res,
        activities,
        'Entity timeline retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
