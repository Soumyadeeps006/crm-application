import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const result = await authService.register(req.body);
      return successResponse(res, result, 'User registered successfully', 201);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body);
      return successResponse(res, result, 'Login successful');
    } catch (error: any) {
      return errorResponse(res, error.message, 401);
    }
  }

  async getProfile(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const user = await authService.getProfile(userId);
      return successResponse(res, user, 'Profile retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async logout(_req: Request, res: Response) {
    // JWT is stateless, so logout is handled on client side
    // This endpoint is mainly for consistency
    return successResponse(res, null, 'Logout successful');
  }
}
