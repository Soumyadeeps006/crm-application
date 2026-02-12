import { Response } from 'express';
import { SearchService } from '../services/search.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const searchService = new SearchService();

export class SearchController {
  async globalSearch(req: AuthRequest, res: Response) {
    try {
      const { query, entities, limit } = req.query;
      const userId = req.user?.userId;

      if (!query) {
        return errorResponse(res, 'Search query is required', 400);
      }

      const results = await searchService.globalSearch(
        {
          query: query as string,
          entities: entities ? JSON.parse(entities as string) : undefined,
          limit: limit ? parseInt(limit as string) : 10,
        },
        userId
      );

      return successResponse(res, results, 'Search completed successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async advancedSearch(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const results = await searchService.advancedSearch(req.body, userId);
      return successResponse(res, results, 'Search completed successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getSearchSuggestions(req: AuthRequest, res: Response) {
    try {
      const { query, limit } = req.query;

      if (!query) {
        return errorResponse(res, 'Search query is required', 400);
      }

      const suggestions = await searchService.getSearchSuggestions(
        query as string,
        limit ? parseInt(limit as string) : 5
      );

      return successResponse(
        res,
        suggestions,
        'Suggestions retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
