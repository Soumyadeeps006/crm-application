import { PrismaClient, Prisma } from '@prisma/client';
import { CreateNoteInput, UpdateNoteInput } from '../validators/note.validator';

const prisma = new PrismaClient();

export class NoteService {
  // Create a new note
  async createNote(data: CreateNoteInput, userId: string) {
    const note = await prisma.note.create({
      data: {
        content: data.content,
        contactId: data.contactId || null,
        companyId: data.companyId || null,
        dealId: data.dealId || null,
        createdById: userId,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        contact: true,
        company: true,
        deal: true,
      },
    });

    // Create activity log
    const entityType = data.contactId
      ? 'contact'
      : data.companyId
        ? 'company'
        : 'deal';
    const entityId = data.contactId || data.companyId || data.dealId || '';

    await prisma.activity.create({
      data: {
        action: 'note_created',
        entityType,
        entityId,
        userId,
        contactId: data.contactId || null,
        companyId: data.companyId || null,
        dealId: data.dealId || null,
        metadata: {
          noteId: note.id,
          content: note.content.substring(0, 100), // First 100 chars
        } as Prisma.JsonObject,
      },
    });

    return note;
  }

  // Get all notes with pagination and filtering
  async getNotes(options: {
    page?: number;
    limit?: number;
    contactId?: string;
    companyId?: string;
    dealId?: string;
    userId?: string;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Filter by entity
    if (options.contactId) {
      where.contactId = options.contactId;
    }
    if (options.companyId) {
      where.companyId = options.companyId;
    }
    if (options.dealId) {
      where.dealId = options.dealId;
    }

    // Filter by creator
    if (options.userId) {
      where.createdById = options.userId;
    }

    const [notes, total] = await Promise.all([
      prisma.note.findMany({
        where,
        skip,
        take: limit,
        include: {
          createdBy: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          contact: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
            },
          },
          company: {
            select: {
              id: true,
              name: true,
            },
          },
          deal: {
            select: {
              id: true,
              title: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.note.count({ where }),
    ]);

    return {
      notes,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get a single note by ID
  async getNoteById(id: string) {
    const note = await prisma.note.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        contact: true,
        company: true,
        deal: true,
      },
    });

    if (!note) {
      throw new Error('Note not found');
    }

    return note;
  }

  // Update a note
  async updateNote(id: string, data: UpdateNoteInput, userId: string) {
    const existingNote = await prisma.note.findUnique({
      where: { id },
    });

    if (!existingNote) {
      throw new Error('Note not found');
    }

    // Check if user owns the note
    if (existingNote.createdById !== userId) {
      throw new Error('You can only edit your own notes');
    }

    const note = await prisma.note.update({
      where: { id },
      data: {
        content: data.content,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        contact: true,
        company: true,
        deal: true,
      },
    });

    // Create activity log
    const entityType = note.contactId
      ? 'contact'
      : note.companyId
        ? 'company'
        : 'deal';
    const entityId = note.contactId || note.companyId || note.dealId || '';

    await prisma.activity.create({
      data: {
        action: 'note_updated',
        entityType,
        entityId,
        userId,
        contactId: note.contactId,
        companyId: note.companyId,
        dealId: note.dealId,
        metadata: {
          noteId: note.id,
        } as Prisma.JsonObject,
      },
    });

    return note;
  }

  // Delete a note
  async deleteNote(id: string, userId: string) {
    const note = await prisma.note.findUnique({
      where: { id },
    });

    if (!note) {
      throw new Error('Note not found');
    }

    // Check if user owns the note
    if (note.createdById !== userId) {
      throw new Error('You can only delete your own notes');
    }

    // Create activity log before deleting
    const entityType = note.contactId
      ? 'contact'
      : note.companyId
        ? 'company'
        : 'deal';
    const entityId = note.contactId || note.companyId || note.dealId || '';

    await prisma.activity.create({
      data: {
        action: 'note_deleted',
        entityType,
        entityId,
        userId,
        contactId: note.contactId,
        companyId: note.companyId,
        dealId: note.dealId,
        metadata: {
          noteId: note.id,
          content: note.content.substring(0, 100),
        } as Prisma.JsonObject,
      },
    });

    await prisma.note.delete({
      where: { id },
    });

    return { message: 'Note deleted successfully' };
  }

  // Get note statistics
  async getNoteStats(userId?: string) {
    const where = userId ? { createdById: userId } : {};

    const [total, contactNotes, companyNotes, dealNotes] = await Promise.all([
      prisma.note.count({ where }),
      prisma.note.count({ where: { ...where, contactId: { not: null } } }),
      prisma.note.count({ where: { ...where, companyId: { not: null } } }),
      prisma.note.count({ where: { ...where, dealId: { not: null } } }),
    ]);

    return {
      total,
      byEntity: {
        contacts: contactNotes,
        companies: companyNotes,
        deals: dealNotes,
      },
    };
  }
}
