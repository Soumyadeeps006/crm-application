import { Response } from 'express';
import { NoteService } from '../services/note.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth.middleware';

const noteService = new NoteService();

export class NoteController {
  async createNote(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const note = await noteService.createNote(req.body, userId);
      return successResponse(res, note, 'Note created successfully', 201);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getNotes(req: AuthRequest, res: Response) {
    try {
      const { page, limit, contactId, companyId, dealId } = req.query;

      const result = await noteService.getNotes({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        contactId: contactId as string,
        companyId: companyId as string,
        dealId: dealId as string,
      });

      return successResponse(res, result, 'Notes retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getNoteById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const note = await noteService.getNoteById(id);
      return successResponse(res, note, 'Note retrieved successfully');
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async updateNote(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const note = await noteService.updateNote(id, req.body, userId);
      return successResponse(res, note, 'Note updated successfully');
    } catch (error: any) {
      const status = error.message.includes('only edit your own') ? 403 : 400;
      return errorResponse(res, error.message, status);
    }
  }

  async deleteNote(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      if (!userId) {
        return errorResponse(res, 'User not authenticated', 401);
      }

      const result = await noteService.deleteNote(id, userId);
      return successResponse(res, result, 'Note deleted successfully');
    } catch (error: any) {
      const status = error.message.includes('only delete your own') ? 403 : 400;
      return errorResponse(res, error.message, status);
    }
  }

  async getNoteStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const stats = await noteService.getNoteStats(userId);
      return successResponse(
        res,
        stats,
        'Note statistics retrieved successfully'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
