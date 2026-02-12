import { PrismaClient, Prisma } from '@prisma/client';
import { CreateTaskInput, UpdateTaskInput } from '../validators/task.validator';

const prisma = new PrismaClient();

export class TaskService {
  // Create a new task
  async createTask(data: CreateTaskInput, userId: string) {
    const task = await prisma.task.create({
      data: {
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        assignedToId: userId,
      },
      include: {
        contact: true,
        company: true,
        deal: true,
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
        entityType: 'task',
        entityId: task.id,
        userId: userId,
        taskId: task.id,
        metadata: {
          title: task.title,
          priority: task.priority,
          status: task.status,
        } as Prisma.JsonObject,
      },
    });

    return task;
  }

  // Get all tasks with pagination and filtering
  async getTasks(options: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    priority?: string;
    contactId?: string;
    companyId?: string;
    dealId?: string;
    userId?: string;
    overdue?: boolean;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Search by title
    if (options.search) {
      where.title = { contains: options.search, mode: 'insensitive' };
    }

    // Filter by status
    if (options.status) {
      where.status = options.status;
    }

    // Filter by priority
    if (options.priority) {
      where.priority = options.priority;
    }

    // Filter by contact
    if (options.contactId) {
      where.contactId = options.contactId;
    }

    // Filter by company
    if (options.companyId) {
      where.companyId = options.companyId;
    }

    // Filter by deal
    if (options.dealId) {
      where.dealId = options.dealId;
    }

    // Filter by assigned user
    if (options.userId) {
      where.assignedToId = options.userId;
    }

    // Filter overdue tasks
    if (options.overdue) {
      where.dueDate = { lt: new Date() };
      where.status = { not: 'completed' };
    }

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        include: {
          contact: true,
          company: true,
          deal: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
        orderBy: [{ status: 'asc' }, { priority: 'desc' }, { dueDate: 'asc' }],
      }),
      prisma.task.count({ where }),
    ]);

    return {
      tasks,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get a single task by ID
  async getTaskById(id: string) {
    const task = await prisma.task.findUnique({
      where: { id },
      include: {
        contact: true,
        company: true,
        deal: true,
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        activities: {
          orderBy: { createdAt: 'desc' },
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

    if (!task) {
      throw new Error('Task not found');
    }

    return task;
  }

  // Update a task
  async updateTask(id: string, data: UpdateTaskInput, userId: string) {
    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      throw new Error('Task not found');
    }

    // If task is being completed, set completedAt
    const updateData: any = { ...data };
    if (data.status === 'completed' && !existingTask.completedAt) {
      updateData.completedAt = new Date();
    }

    // Convert date strings to Date objects
    if (updateData.dueDate) {
      updateData.dueDate = new Date(updateData.dueDate);
    }
    if (updateData.completedAt) {
      updateData.completedAt = new Date(updateData.completedAt);
    }

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
      include: {
        contact: true,
        company: true,
        deal: true,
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
        entityType: 'task',
        entityId: task.id,
        userId: userId,
        taskId: task.id,
        metadata: {
          changes: data,
          previousStatus: existingTask.status,
          newStatus: task.status,
        } as Prisma.JsonObject,
      },
    });

    return task;
  }

  // Delete a task
  async deleteTask(id: string, userId: string) {
    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    // Create activity log before deleting
    await prisma.activity.create({
      data: {
        action: 'deleted',
        entityType: 'task',
        entityId: task.id,
        userId: userId,
        metadata: {
          title: task.title,
          status: task.status,
          priority: task.priority,
        } as Prisma.JsonObject,
      },
    });

    await prisma.task.delete({
      where: { id },
    });

    return { message: 'Task deleted successfully' };
  }

  // Get task statistics
  async getTaskStats(userId?: string) {
    const where = userId ? { assignedToId: userId } : {};

    const [
      total,
      pending,
      inProgress,
      completed,
      cancelled,
      lowPriority,
      mediumPriority,
      highPriority,
      urgentPriority,
      overdue,
    ] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.count({ where: { ...where, status: 'pending' } }),
      prisma.task.count({ where: { ...where, status: 'in-progress' } }),
      prisma.task.count({ where: { ...where, status: 'completed' } }),
      prisma.task.count({ where: { ...where, status: 'cancelled' } }),
      prisma.task.count({ where: { ...where, priority: 'low' } }),
      prisma.task.count({ where: { ...where, priority: 'medium' } }),
      prisma.task.count({ where: { ...where, priority: 'high' } }),
      prisma.task.count({ where: { ...where, priority: 'urgent' } }),
      prisma.task.count({
        where: {
          ...where,
          dueDate: { lt: new Date() },
          status: { not: 'completed' },
        },
      }),
    ]);

    return {
      total,
      byStatus: {
        pending,
        inProgress,
        completed,
        cancelled,
      },
      byPriority: {
        low: lowPriority,
        medium: mediumPriority,
        high: highPriority,
        urgent: urgentPriority,
      },
      overdue,
    };
  }
}
