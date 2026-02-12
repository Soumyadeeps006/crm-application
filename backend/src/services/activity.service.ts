import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ActivityService {
  // Get activities with pagination and filtering
  async getActivities(options: {
    page?: number;
    limit?: number;
    entityType?: string;
    entityId?: string;
    action?: string;
    userId?: string;
    contactId?: string;
    companyId?: string;
    dealId?: string;
    taskId?: string;
    startDate?: string;
    endDate?: string;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Filter by entity type
    if (options.entityType) {
      where.entityType = options.entityType;
    }

    // Filter by entity ID
    if (options.entityId) {
      where.entityId = options.entityId;
    }

    // Filter by action
    if (options.action) {
      where.action = options.action;
    }

    // Filter by user
    if (options.userId) {
      where.userId = options.userId;
    }

    // Filter by related entities
    if (options.contactId) {
      where.contactId = options.contactId;
    }
    if (options.companyId) {
      where.companyId = options.companyId;
    }
    if (options.dealId) {
      where.dealId = options.dealId;
    }
    if (options.taskId) {
      where.taskId = options.taskId;
    }

    // Filter by date range
    if (options.startDate || options.endDate) {
      where.createdAt = {};
      if (options.startDate) {
        where.createdAt.gte = new Date(options.startDate);
      }
      if (options.endDate) {
        where.createdAt.lte = new Date(options.endDate);
      }
    }

    const [activities, total] = await Promise.all([
      prisma.activity.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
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
          task: {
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
      prisma.activity.count({ where }),
    ]);

    return {
      activities,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get activity by ID
  async getActivityById(id: string) {
    const activity = await prisma.activity.findUnique({
      where: { id },
      include: {
        user: {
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
        task: true,
      },
    });

    if (!activity) {
      throw new Error('Activity not found');
    }

    return activity;
  }

  // Get activity statistics
  async getActivityStats(userId?: string) {
    const where = userId ? { userId } : {};

    const [
      total,
      created,
      updated,
      deleted,
      contactActivities,
      companyActivities,
      dealActivities,
      taskActivities,
    ] = await Promise.all([
      prisma.activity.count({ where }),
      prisma.activity.count({ where: { ...where, action: 'created' } }),
      prisma.activity.count({ where: { ...where, action: 'updated' } }),
      prisma.activity.count({ where: { ...where, action: 'deleted' } }),
      prisma.activity.count({ where: { ...where, entityType: 'contact' } }),
      prisma.activity.count({ where: { ...where, entityType: 'company' } }),
      prisma.activity.count({ where: { ...where, entityType: 'deal' } }),
      prisma.activity.count({ where: { ...where, entityType: 'task' } }),
    ]);

    return {
      total,
      byAction: {
        created,
        updated,
        deleted,
      },
      byEntity: {
        contacts: contactActivities,
        companies: companyActivities,
        deals: dealActivities,
        tasks: taskActivities,
      },
    };
  }

  // Get recent activities (for dashboard)
  async getRecentActivities(limit: number = 10, userId?: string) {
    const where = userId ? { userId } : {};

    const activities = await prisma.activity.findMany({
      where,
      take: limit,
      include: {
        user: {
          select: {
            id: true,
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
        task: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return activities;
  }

  // Get activity timeline for an entity
  async getEntityTimeline(entityType: string, entityId: string) {
    const activities = await prisma.activity.findMany({
      where: {
        entityType,
        entityId,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return activities;
  }
}
