import { PrismaClient, Prisma } from '@prisma/client';
import { CreateDealInput, UpdateDealInput } from '../validators/deal.validator';

const prisma = new PrismaClient();

export class DealService {
  // Create a new deal
  async createDeal(data: CreateDealInput, userId: string) {
    const deal = await prisma.deal.create({
      data: {
        title: data.title,
        description: data.description,
        value: data.value,
        stage: data.stage || 'qualification',
        probability: data.probability || 0,
        expectedCloseDate: data.expectedCloseDate
          ? new Date(data.expectedCloseDate)
          : null,
        actualCloseDate: data.actualCloseDate
          ? new Date(data.actualCloseDate)
          : null,
        source: data.source || null,
        notes: data.notes || null,
        contactId: data.contactId || null,
        companyId: data.companyId || null,
        assignedToId: userId,
      },
      include: {
        contact: true,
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
        entityType: 'deal',
        entityId: deal.id,
        userId: userId,
        dealId: deal.id,
        metadata: {
          title: deal.title,
          value: deal.value,
          stage: deal.stage,
        } as Prisma.JsonObject,
      },
    });

    return deal;
  }

  // Get all deals with pagination and filtering
  async getDeals(options: {
    page?: number;
    limit?: number;
    search?: string;
    stage?: string;
    contactId?: string;
    companyId?: string;
    userId?: string;
    minValue?: number;
    maxValue?: number;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Search by title
    if (options.search) {
      where.title = { contains: options.search, mode: 'insensitive' };
    }

    // Filter by stage
    if (options.stage) {
      where.stage = options.stage;
    }

    // Filter by contact
    if (options.contactId) {
      where.contactId = options.contactId;
    }

    // Filter by company
    if (options.companyId) {
      where.companyId = options.companyId;
    }

    // Filter by assigned user
    if (options.userId) {
      where.assignedToId = options.userId;
    }

    // Filter by value range
    if (options.minValue !== undefined || options.maxValue !== undefined) {
      where.value = {};
      if (options.minValue !== undefined) {
        where.value.gte = options.minValue;
      }
      if (options.maxValue !== undefined) {
        where.value.lte = options.maxValue;
      }
    }

    const [deals, total] = await Promise.all([
      prisma.deal.findMany({
        where,
        skip,
        take: limit,
        include: {
          contact: true,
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
      prisma.deal.count({ where }),
    ]);

    return {
      deals,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get a single deal by ID
  async getDealById(id: string) {
    const deal = await prisma.deal.findUnique({
      where: { id },
      include: {
        contact: true,
        company: true,
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        tasks: {
          orderBy: { createdAt: 'desc' },
        },
        dealNotes: {
          orderBy: { createdAt: 'desc' },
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

    if (!deal) {
      throw new Error('Deal not found');
    }

    return deal;
  }

  // Update a deal
  async updateDeal(id: string, data: UpdateDealInput, userId: string) {
    const existingDeal = await prisma.deal.findUnique({
      where: { id },
    });

    if (!existingDeal) {
      throw new Error('Deal not found');
    }

    // Build update data
    const updateData: any = {};

    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined)
      updateData.description = data.description;
    if (data.value !== undefined) updateData.value = data.value;
    if (data.stage !== undefined) updateData.stage = data.stage;
    if (data.probability !== undefined)
      updateData.probability = data.probability;
    if (data.source !== undefined) updateData.source = data.source;
    if (data.notes !== undefined) updateData.notes = data.notes;
    if (data.contactId !== undefined) updateData.contactId = data.contactId;
    if (data.companyId !== undefined) updateData.companyId = data.companyId;

    // If deal is being closed, set actualCloseDate
    if (data.stage === 'closed-won' || data.stage === 'closed-lost') {
      if (!existingDeal.actualCloseDate && !data.actualCloseDate) {
        updateData.actualCloseDate = new Date();
      }
    }

    // Convert date strings to Date objects
    if (data.expectedCloseDate !== undefined) {
      updateData.expectedCloseDate = new Date(data.expectedCloseDate);
    }
    if (data.actualCloseDate !== undefined) {
      updateData.actualCloseDate = new Date(data.actualCloseDate);
    }

    const deal = await prisma.deal.update({
      where: { id },
      data: updateData,
      include: {
        contact: true,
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
        entityType: 'deal',
        entityId: deal.id,
        userId: userId,
        dealId: deal.id,
        metadata: {
          changes: data,
          previousStage: existingDeal.stage,
          newStage: deal.stage,
        } as Prisma.JsonObject,
      },
    });

    return deal;
  }

  // Delete a deal
  async deleteDeal(id: string, userId: string) {
    const deal = await prisma.deal.findUnique({
      where: { id },
    });

    if (!deal) {
      throw new Error('Deal not found');
    }

    // Create activity log before deleting
    await prisma.activity.create({
      data: {
        action: 'deleted',
        entityType: 'deal',
        entityId: deal.id,
        userId: userId,
        metadata: {
          title: deal.title,
          value: deal.value,
          stage: deal.stage,
        } as Prisma.JsonObject,
      },
    });

    await prisma.deal.delete({
      where: { id },
    });

    return { message: 'Deal deleted successfully' };
  }

  // Get deal statistics
  async getDealStats(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const [
      total,
      qualification,
      proposal,
      negotiation,
      closedWon,
      closedLost,
      totalValue,
      wonValue,
    ] = await Promise.all([
      prisma.deal.count({ where }),
      prisma.deal.count({ where: { ...where, stage: 'qualification' } }),
      prisma.deal.count({ where: { ...where, stage: 'proposal' } }),
      prisma.deal.count({ where: { ...where, stage: 'negotiation' } }),
      prisma.deal.count({ where: { ...where, stage: 'closed-won' } }),
      prisma.deal.count({ where: { ...where, stage: 'closed-lost' } }),
      prisma.deal.aggregate({
        where,
        _sum: { value: true },
      }),
      prisma.deal.aggregate({
        where: { ...where, stage: 'closed-won' },
        _sum: { value: true },
      }),
    ]);

    const totalAmount = totalValue._sum?.value ?? 0;
    const wonAmount = wonValue._sum?.value ?? 0;

    return {
      total,
      byStage: {
        qualification,
        proposal,
        negotiation,
        closedWon,
        closedLost,
      },
      revenue: {
        total: totalAmount,
        won: wonAmount,
        inPipeline: totalAmount - wonAmount,
      },
    };
  }

  // Get deals by pipeline stage
  async getDealsByPipeline(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const stages = [
      'qualification',
      'proposal',
      'negotiation',
      'closed-won',
      'closed-lost',
    ];

    const pipeline = await Promise.all(
      stages.map(async (stage) => {
        const deals = await prisma.deal.findMany({
          where: { ...where, stage },
          include: {
            contact: true,
            company: true,
          },
          orderBy: { createdAt: 'desc' },
        });

        const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0);

        return {
          stage,
          count: deals.length,
          totalValue,
          deals,
        };
      })
    );

    return pipeline;
  }
}
