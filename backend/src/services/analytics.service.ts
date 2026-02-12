import { PrismaClient } from '@prisma/client';
import { AnalyticsQueryInput } from '../validators/analytics.validator';

const prisma = new PrismaClient();

export class AnalyticsService {
  // Get dashboard summary statistics
  async getDashboardStats(userId?: string, period: string = 'month') {
    const dateFilter = this.getDateFilter(period);
    const userFilter = userId ? { assignedToId: userId } : {};

    const [
      totalContacts,
      totalCompanies,
      totalDeals,
      totalTasks,
      openDeals,
      closedWonDeals,
      totalRevenue,
      pipelineValue,
      pendingTasks,
      completedTasks,
      recentActivities,
    ] = await Promise.all([
      // Total contacts
      prisma.contact.count({ where: userFilter }),

      // Total companies
      prisma.company.count({ where: userFilter }),

      // Total deals
      prisma.deal.count({ where: userFilter }),

      // Total tasks
      prisma.task.count({ where: userFilter }),

      // Open deals
      prisma.deal.count({
        where: {
          ...userFilter,
          stage: { notIn: ['closed-won', 'closed-lost'] },
        },
      }),

      // Closed won deals
      prisma.deal.count({
        where: {
          ...userFilter,
          stage: 'closed-won',
          ...dateFilter,
        },
      }),

      // Total revenue (closed-won deals)
      prisma.deal.aggregate({
        where: {
          ...userFilter,
          stage: 'closed-won',
          ...dateFilter,
        },
        _sum: { value: true },
      }),

      // Pipeline value (open deals)
      prisma.deal.aggregate({
        where: {
          ...userFilter,
          stage: { notIn: ['closed-won', 'closed-lost'] },
        },
        _sum: { value: true },
      }),

      // Pending tasks
      prisma.task.count({
        where: {
          ...userFilter,
          status: { in: ['pending', 'in-progress'] },
        },
      }),

      // Completed tasks
      prisma.task.count({
        where: {
          ...userFilter,
          status: 'completed',
          ...dateFilter,
        },
      }),

      // Recent activities
      prisma.activity.findMany({
        where: userId ? { userId } : {},
        take: 10,
        orderBy: { createdAt: 'desc' },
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
        },
      }),
    ]);

    return {
      overview: {
        totalContacts,
        totalCompanies,
        totalDeals,
        totalTasks,
      },
      deals: {
        open: openDeals,
        closedWon: closedWonDeals,
        totalRevenue: totalRevenue._sum.value || 0,
        pipelineValue: pipelineValue._sum.value || 0,
        winRate: totalDeals > 0 ? (closedWonDeals / totalDeals) * 100 : 0,
      },
      tasks: {
        pending: pendingTasks,
        completed: completedTasks,
        completionRate:
          pendingTasks + completedTasks > 0
            ? (completedTasks / (pendingTasks + completedTasks)) * 100
            : 0,
      },
      recentActivities,
    };
  }

  // Get revenue trends over time
  async getRevenueTrends(options: AnalyticsQueryInput) {
    const where: any = {
      stage: 'closed-won',
    };

    if (options.startDate || options.endDate) {
      where.actualCloseDate = {};
      if (options.startDate) {
        where.actualCloseDate.gte = new Date(options.startDate);
      }
      if (options.endDate) {
        where.actualCloseDate.lte = new Date(options.endDate);
      }
    }

    if (options.userId) {
      where.assignedToId = options.userId;
    }

    const deals = await prisma.deal.findMany({
      where,
      select: {
        value: true,
        actualCloseDate: true,
      },
      orderBy: {
        actualCloseDate: 'asc',
      },
    });

    // Group by period
    const trends = this.groupByPeriod(deals, options.groupBy || 'month');

    return trends;
  }

  // Get pipeline analytics by stage
  async getPipelineAnalytics(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const dealsByStage = await prisma.deal.groupBy({
      by: ['stage'],
      where: {
        ...where,
        stage: { notIn: ['closed-won', 'closed-lost'] },
      },
      _count: { id: true },
      _sum: { value: true },
    });

    return dealsByStage.map((stage) => ({
      stage: stage.stage,
      count: stage._count.id,
      value: stage._sum.value || 0,
    }));
  }

  // Get deal conversion funnel
  async getDealFunnel(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const stages = ['qualification', 'proposal', 'negotiation', 'closed-won'];

    const funnel = await Promise.all(
      stages.map(async (stage) => {
        const count = await prisma.deal.count({
          where: {
            ...where,
            stage,
          },
        });
        return { stage, count };
      })
    );

    return funnel;
  }

  // Get performance metrics by user
  async getUserPerformance(startDate?: string, endDate?: string) {
    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.lte = new Date(endDate);
    }

    const users = await prisma.user.findMany({
      where: { isActive: true },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
      },
    });

    const performance = await Promise.all(
      users.map(async (user) => {
        const [dealsCreated, dealsWon, tasksCompleted, activitiesLogged] =
          await Promise.all([
            prisma.deal.count({
              where: {
                assignedToId: user.id,
                ...dateFilter,
              },
            }),
            prisma.deal.count({
              where: {
                assignedToId: user.id,
                stage: 'closed-won',
                ...dateFilter,
              },
            }),
            prisma.task.count({
              where: {
                assignedToId: user.id,
                status: 'completed',
                ...dateFilter,
              },
            }),
            prisma.activity.count({
              where: {
                userId: user.id,
                ...dateFilter,
              },
            }),
          ]);

        return {
          user: {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
          },
          metrics: {
            dealsCreated,
            dealsWon,
            tasksCompleted,
            activitiesLogged,
            winRate: dealsCreated > 0 ? (dealsWon / dealsCreated) * 100 : 0,
          },
        };
      })
    );

    return performance;
  }

  // Get top performing contacts (by deal value)
  async getTopContacts(limit: number = 10, userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const contacts = await prisma.contact.findMany({
      where,
      include: {
        deals: {
          where: { stage: 'closed-won' },
          select: { value: true },
        },
      },
    });

    const contactsWithRevenue = contacts
      .map((contact) => ({
        id: contact.id,
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        company: contact.company,
        totalRevenue: contact.deals.reduce((sum, deal) => sum + deal.value, 0),
        dealCount: contact.deals.length,
      }))
      .filter((c) => c.totalRevenue > 0)
      .sort((a, b) => b.totalRevenue - a.totalRevenue)
      .slice(0, limit);

    return contactsWithRevenue;
  }

  // Get activity insights
  async getActivityInsights(userId?: string, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const where: any = { createdAt: { gte: startDate } };
    if (userId) where.userId = userId;

    const [totalActivities, activitiesByAction, activitiesByEntity] =
      await Promise.all([
        prisma.activity.count({ where }),

        prisma.activity.groupBy({
          by: ['action'],
          where,
          _count: { id: true },
        }),

        prisma.activity.groupBy({
          by: ['entityType'],
          where,
          _count: { id: true },
        }),
      ]);

    return {
      totalActivities,
      averagePerDay: totalActivities / days,
      byAction: activitiesByAction.map((a) => ({
        action: a.action,
        count: a._count.id,
      })),
      byEntity: activitiesByEntity.map((e) => ({
        entityType: e.entityType,
        count: e._count.id,
      })),
    };
  }

  // Helper function to get date filter based on period
  private getDateFilter(period: string) {
    const now = new Date();
    const filters: any = {};

    switch (period) {
      case 'today':
        filters.createdAt = {
          gte: new Date(now.setHours(0, 0, 0, 0)),
        };
        break;
      case 'week':
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        filters.createdAt = { gte: weekAgo };
        break;
      case 'month':
        const monthAgo = new Date(now);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        filters.createdAt = { gte: monthAgo };
        break;
      case 'quarter':
        const quarterAgo = new Date(now);
        quarterAgo.setMonth(quarterAgo.getMonth() - 3);
        filters.createdAt = { gte: quarterAgo };
        break;
      case 'year':
        const yearAgo = new Date(now);
        yearAgo.setFullYear(yearAgo.getFullYear() - 1);
        filters.createdAt = { gte: yearAgo };
        break;
      default:
        break;
    }

    return filters;
  }

  // Helper function to group data by period
  private groupByPeriod(data: any[], groupBy: string = 'month') {
    const grouped: any = {};

    data.forEach((item) => {
      const date = new Date(item.actualCloseDate);
      let key: string;

      switch (groupBy) {
        case 'day':
          key = date.toISOString().split('T')[0];
          break;
        case 'week':
          const week = this.getWeekNumber(date);
          key = `${date.getFullYear()}-W${week}`;
          break;
        case 'month':
          key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          break;
        case 'quarter':
          const quarter = Math.floor(date.getMonth() / 3) + 1;
          key = `${date.getFullYear()}-Q${quarter}`;
          break;
        case 'year':
          key = String(date.getFullYear());
          break;
        default:
          key = date.toISOString().split('T')[0];
      }

      if (!grouped[key]) {
        grouped[key] = {
          period: key,
          revenue: 0,
          count: 0,
        };
      }

      grouped[key].revenue += item.value;
      grouped[key].count += 1;
    });

    return Object.values(grouped);
  }

  // Helper function to get week number
  private getWeekNumber(date: Date): number {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear =
      (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  }
}
