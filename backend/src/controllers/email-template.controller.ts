import { Response } from 'express';
import { EmailTemplateService } from '../services/email-template.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const emailTemplateService = new EmailTemplateService();

export class EmailTemplateController {
  async createTemplate(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const template = await emailTemplateService.createTemplate(
        req.body,
        userId
      );
      return successResponse(
        res,
        template,
        'Template created successfully',
        201
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getTemplates(req: AuthRequest, res: Response) {
    try {
      const { page, limit, category, isActive, search } = req.query;

      const result = await emailTemplateService.getTemplates({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        category: category as string,
        isActive:
          isActive === 'true' ? true : isActive === 'false' ? false : undefined,
        search: search as string,
      });

      return successResponse(res, result, 'Templates retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getTemplateById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const template = await emailTemplateService.getTemplateById(id);
      return successResponse(res, template, 'Template retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async updateTemplate(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const template = await emailTemplateService.updateTemplate(
        id,
        req.body,
        userId
      );
      return successResponse(res, template, 'Template updated successfully');
    } catch (error: any) {
      const status = error.message.includes('only edit your own') ? 403 : 400;
      return errorResponse(res, error.message, status);
    }
  }

  async deleteTemplate(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await emailTemplateService.deleteTemplate(id, userId);
      return successResponse(res, result, 'Template deleted successfully');
    } catch (error: any) {
      const status = error.message.includes('only delete your own') ? 403 : 400;
      return errorResponse(res, error.message, status);
    }
  }

  async renderTemplate(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { variables } = req.body;

      const rendered = await emailTemplateService.renderTemplate(
        id,
        variables || {}
      );
      return successResponse(res, rendered, 'Template rendered successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async sendEmail(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await emailTemplateService.sendEmail(req.body, userId);
      return successResponse(res, result, 'Email sent successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getCategories(req: AuthRequest, res: Response) {
    try {
      const categories = await emailTemplateService.getCategories();
      return successResponse(
        res,
        categories,
        'Categories retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
