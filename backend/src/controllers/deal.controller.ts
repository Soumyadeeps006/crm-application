import { Response } from 'express';
import { DealService } from '../services/deal.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const dealService = new DealService();

export class DealController {
  async createDeal(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const deal = await dealService.createDeal(req.body, userId);
      return successResponse(res, deal, 'Deal created successfully', 201);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getDeals(req: AuthRequest, res: Response) {
    try {
      const {
        page,
        limit,
        search,
        stage,
        contactId,
        companyId,
        minValue,
        maxValue,
      } = req.query;

      const result = await dealService.getDeals({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        search: search as string,
        stage: stage as string,
        contactId: contactId as string,
        companyId: companyId as string,
        minValue: minValue ? parseFloat(minValue as string) : undefined,
        maxValue: maxValue ? parseFloat(maxValue as string) : undefined,
      });

      return successResponse(res, result, 'Deals retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getDealById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const deal = await dealService.getDealById(id);
      return successResponse(res, deal, 'Deal retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async updateDeal(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const deal = await dealService.updateDeal(id, req.body, userId);
      return successResponse(res, deal, 'Deal updated successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteDeal(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await dealService.deleteDeal(id, userId);
      return successResponse(res, result, 'Deal deleted successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getDealStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const stats = await dealService.getDealStats(userId);
      return successResponse(
        res,
        stats,
        'Deal statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getDealsByPipeline(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const pipeline = await dealService.getDealsByPipeline(userId);
      return successResponse(res, pipeline, 'Pipeline retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
