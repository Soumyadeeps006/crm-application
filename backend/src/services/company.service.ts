import { PrismaClient } from '@prisma/client';
import {
  CreateCompanyInput,
  UpdateCompanyInput,
} from '../validators/company.validator';

const prisma = new PrismaClient();

export class CompanyService {
  // Create a new company
  async createCompany(data: CreateCompanyInput, userId: string) {
    const company = await prisma.company.create({
      data: {
        ...data,
        assignedToId: userId,
      },
      include: {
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
        entityType: 'company',
        entityId: company.id,
        userId: userId,
        companyId: company.id,
        metadata: {
          name: company.name,
          industry: company.industry,
        },
      },
    });

    return company;
  }

  // Get all companies with pagination and filtering
  async getCompanies(options: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    industry?: string;
    userId?: string;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Search by name
    if (options.search) {
      where.name = { contains: options.search, mode: 'insensitive' };
    }

    // Filter by status
    if (options.status) {
      where.status = options.status;
    }

    // Filter by industry
    if (options.industry) {
      where.industry = options.industry;
    }

    // Filter by assigned user
    if (options.userId) {
      where.assignedToId = options.userId;
    }

    const [companies, total] = await Promise.all([
      prisma.company.findMany({
        where,
        skip,
        take: limit,
        include: {
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          _count: {
            select: {
              contacts: true,
              deals: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.company.count({ where }),
    ]);

    return {
      companies,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get a single company by ID
  async getCompanyById(id: string) {
    const company = await prisma.company.findUnique({
      where: { id },
      include: {
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        contacts: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        deals: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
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

    if (!company) {
      throw new Error('Company not found');
    }

    return company;
  }

  // Update a company
  async updateCompany(id: string, data: UpdateCompanyInput, userId: string) {
    const existingCompany = await prisma.company.findUnique({
      where: { id },
    });

    if (!existingCompany) {
      throw new Error('Company not found');
    }

    const company = await prisma.company.update({
      where: { id },
      data,
      include: {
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
        entityType: 'company',
        entityId: company.id,
        userId: userId,
        companyId: company.id,
        metadata: {
          changes: data,
        },
      },
    });

    return company;
  }

  // Delete a company
  async deleteCompany(id: string, userId: string) {
    const company = await prisma.company.findUnique({
      where: { id },
    });

    if (!company) {
      throw new Error('Company not found');
    }

    // Create activity log before deleting
    await prisma.activity.create({
      data: {
        action: 'deleted',
        entityType: 'company',
        entityId: company.id,
        userId: userId,
        metadata: {
          name: company.name,
          industry: company.industry,
        },
      },
    });

    await prisma.company.delete({
      where: { id },
    });

    return { message: 'Company deleted successfully' };
  }

  // Get company statistics
  async getCompanyStats(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const [total, prospects, customers, partners] = await Promise.all([
      prisma.company.count({ where }),
      prisma.company.count({ where: { ...where, status: 'prospect' } }),
      prisma.company.count({ where: { ...where, status: 'customer' } }),
      prisma.company.count({ where: { ...where, status: 'partner' } }),
    ]);

    return {
      total,
      byStatus: {
        prospect: prospects,
        customer: customers,
        partner: partners,
      },
    };
  }
}
