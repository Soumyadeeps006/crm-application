import { Response } from 'express';
import { CompanyService } from '../services/company.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const companyService = new CompanyService();

export class CompanyController {
  async createCompany(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const company = await companyService.createCompany(req.body, userId);
      return successResponse(res, company, 'Company created successfully', 201);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getCompanies(req: AuthRequest, res: Response) {
    try {
      const { page, limit, search, status, industry } = req.query;

      const result = await companyService.getCompanies({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        search: search as string,
        status: status as string,
        industry: industry as string,
      });

      return successResponse(res, result, 'Companies retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getCompanyById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const company = await companyService.getCompanyById(id);
      return successResponse(res, company, 'Company retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async updateCompany(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const company = await companyService.updateCompany(id, req.body, userId);
      return successResponse(res, company, 'Company updated successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteCompany(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await companyService.deleteCompany(id, userId);
      return successResponse(res, result, 'Company deleted successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getCompanyStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const stats = await companyService.getCompanyStats(userId);
      return successResponse(
        res,
        stats,
        'Company statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
