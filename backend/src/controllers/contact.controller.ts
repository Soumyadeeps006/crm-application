import { Response } from 'express';
import { ContactService } from '../services/contact.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const contactService = new ContactService();

export class ContactController {
  async createContact(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const contact = await contactService.createContact(req.body, userId);
      return successResponse(res, contact, 'Contact created successfully', 201);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getContacts(req: AuthRequest, res: Response) {
    try {
      const { page, limit, search, status, companyId } = req.query;

      const result = await contactService.getContacts({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        search: search as string,
        status: status as string,
        companyId: companyId as string,
      });

      return successResponse(res, result, 'Contacts retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getContactById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const contact = await contactService.getContactById(id);
      return successResponse(res, contact, 'Contact retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async updateContact(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const contact = await contactService.updateContact(id, req.body, userId);
      return successResponse(res, contact, 'Contact updated successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteContact(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await contactService.deleteContact(id, userId);
      return successResponse(res, result, 'Contact deleted successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getContactStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const stats = await contactService.getContactStats(userId);
      return successResponse(
        res,
        stats,
        'Contact statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
