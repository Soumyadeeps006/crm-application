import { PrismaClient } from '@prisma/client';
import {
  CreateContactInput,
  UpdateContactInput,
} from '../validators/contact.validator';

const prisma = new PrismaClient();

export class ContactService {
  // Create a new contact
  async createContact(data: CreateContactInput, userId: string) {
    const contact = await prisma.contact.create({
      data: {
        ...data,
        assignedToId: userId,
      },
      include: {
        company: true,
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Create activity log
    await prisma.activity.create({
      data: {
        action: 'created',
        entityType: 'contact',
        entityId: contact.id,
        userId: userId,
        contactId: contact.id,
        metadata: {
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
        },
      },
    });

    return contact;
  }

  // Get all contacts with pagination and filtering
  async getContacts(options: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    companyId?: string;
    userId?: string;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Search by name or email
    if (options.search) {
      where.OR = [
        { firstName: { contains: options.search, mode: 'insensitive' } },
        { lastName: { contains: options.search, mode: 'insensitive' } },
        { email: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    // Filter by status
    if (options.status) {
      where.status = options.status;
    }

    // Filter by company
    if (options.companyId) {
      where.companyId = options.companyId;
    }

    // Filter by assigned user
    if (options.userId) {
      where.assignedToId = options.userId;
    }

    const [contacts, total] = await Promise.all([
      prisma.contact.findMany({
        where,
        skip,
        take: limit,
        include: {
          company: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.contact.count({ where }),
    ]);

    return {
      contacts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get a single contact by ID
  async getContactById(id: string) {
    const contact = await prisma.contact.findUnique({
      where: { id },
      include: {
        company: true,
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        deals: true,
        tasks: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
        notes: {
          orderBy: { createdAt: 'desc' },
          take: 5,
          include: {
            createdBy: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        activities: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    });

    if (!contact) {
      throw new Error('Contact not found');
    }

    return contact;
  }

  // Update a contact
  async updateContact(id: string, data: UpdateContactInput, userId: string) {
    const existingContact = await prisma.contact.findUnique({
      where: { id },
    });

    if (!existingContact) {
      throw new Error('Contact not found');
    }

    const contact = await prisma.contact.update({
      where: { id },
      data,
      include: {
        company: true,
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Create activity log
    await prisma.activity.create({
      data: {
        action: 'updated',
        entityType: 'contact',
        entityId: contact.id,
        userId: userId,
        contactId: contact.id,
        metadata: {
          changes: data,
        },
      },
    });

    return contact;
  }

  // Delete a contact
  async deleteContact(id: string, userId: string) {
    const contact = await prisma.contact.findUnique({
      where: { id },
    });

    if (!contact) {
      throw new Error('Contact not found');
    }

    // Create activity log before deleting
    await prisma.activity.create({
      data: {
        action: 'deleted',
        entityType: 'contact',
        entityId: contact.id,
        userId: userId,
        metadata: {
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
        },
      },
    });

    await prisma.contact.delete({
      where: { id },
    });

    return { message: 'Contact deleted successfully' };
  }

  // Get contact statistics
  async getContactStats(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const [total, leads, prospects, customers, partners] = await Promise.all([
      prisma.contact.count({ where }),
      prisma.contact.count({ where: { ...where, status: 'lead' } }),
      prisma.contact.count({ where: { ...where, status: 'prospect' } }),
      prisma.contact.count({ where: { ...where, status: 'customer' } }),
      prisma.contact.count({ where: { ...where, status: 'partner' } }),
    ]);

    return {
      total,
      byStatus: {
        lead: leads,
        prospect: prospects,
        customer: customers,
        partner: partners,
      },
    };
  }
}
