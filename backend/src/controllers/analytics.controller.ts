import { Response } from 'express';
import { AnalyticsService } from '../services/analytics.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const analyticsService = new AnalyticsService();

export class AnalyticsController {
  async getDashboardStats(req: AuthRequest, res: Response) {
    try {
      const { period } = req.query;
      const userId = req.user?.userId;

      const stats = await analyticsService.getDashboardStats(
        userId,
        (period as string) || 'month'
      );

      return successResponse(
        res,
        stats,
        'Dashboard statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getRevenueTrends(req: AuthRequest, res: Response) {
    try {
      const { startDate, endDate, groupBy } = req.query;
      const userId = req.user?.userId;

      const trends = await analyticsService.getRevenueTrends({
        startDate: startDate as string,
        endDate: endDate as string,
        userId,
        groupBy:
          (groupBy as 'day' | 'week' | 'month' | 'quarter' | 'year') || 'month',
      });

      return successResponse(
        res,
        trends,
        'Revenue trends retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getPipelineAnalytics(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const pipeline = await analyticsService.getPipelineAnalytics(userId);

      return successResponse(
        res,
        pipeline,
        'Pipeline analytics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getDealFunnel(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const funnel = await analyticsService.getDealFunnel(userId);

      return successResponse(res, funnel, 'Deal funnel retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getUserPerformance(req: AuthRequest, res: Response) {
    try {
      const { startDate, endDate } = req.query;

      const performance = await analyticsService.getUserPerformance(
        startDate as string,
        endDate as string
      );

      return successResponse(
        res,
        performance,
        'User performance retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getTopContacts(req: AuthRequest, res: Response) {
    try {
      const { limit } = req.query;
      const userId = req.user?.userId;

      const topContacts = await analyticsService.getTopContacts(
        limit ? parseInt(limit as string) : 10,
        userId
      );

      return successResponse(
        res,
        topContacts,
        'Top contacts retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getActivityInsights(req: AuthRequest, res: Response) {
    try {
      const { days } = req.query;
      const userId = req.user?.userId;

      const insights = await analyticsService.getActivityInsights(
        userId,
        days ? parseInt(days as string) : 30
      );

      return successResponse(
        res,
        insights,
        'Activity insights retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
