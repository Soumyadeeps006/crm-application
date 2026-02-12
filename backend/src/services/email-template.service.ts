import { PrismaClient, Prisma } from '@prisma/client';
import {
  CreateEmailTemplateInput,
  UpdateEmailTemplateInput,
  SendEmailInput,
} from '../validators/email-template.validator';

const prisma = new PrismaClient();

export class EmailTemplateService {
  // Create email template
  async createTemplate(data: CreateEmailTemplateInput, userId: string) {
    const template = await prisma.emailTemplate.create({
      data: {
        name: data.name,
        subject: data.subject,
        body: data.body,
        category: data.category || 'general',
        isActive: data.isActive ?? true,
        variables: (data.variables || {}) as Prisma.JsonObject,
        createdById: userId,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    return template;
  }

  // Get all templates with pagination and filtering
  async getTemplates(options: {
    page?: number;
    limit?: number;
    category?: string;
    isActive?: boolean;
    search?: string;
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (options.category) {
      where.category = options.category;
    }

    if (options.isActive !== undefined) {
      where.isActive = options.isActive;
    }

    if (options.search) {
      where.OR = [
        { name: { contains: options.search, mode: 'insensitive' } },
        { subject: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    const [templates, total] = await Promise.all([
      prisma.emailTemplate.findMany({
        where,
        skip,
        take: limit,
        include: {
          createdBy: {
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
      }),
      prisma.emailTemplate.count({ where }),
    ]);

    return {
      templates,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get template by ID
  async getTemplateById(id: string) {
    const template = await prisma.emailTemplate.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!template) {
      throw new Error('Template not found');
    }

    return template;
  }

  // Update template
  async updateTemplate(
    id: string,
    data: UpdateEmailTemplateInput,
    userId: string
  ) {
    const existingTemplate = await prisma.emailTemplate.findUnique({
      where: { id },
    });

    if (!existingTemplate) {
      throw new Error('Template not found');
    }

    // Check ownership
    if (existingTemplate.createdById !== userId) {
      throw new Error('You can only edit your own templates');
    }

    const template = await prisma.emailTemplate.update({
      where: { id },
      data: {
        name: data.name,
        subject: data.subject,
        body: data.body,
        category: data.category,
        isActive: data.isActive,
        variables: data.variables
          ? (data.variables as Prisma.JsonObject)
          : undefined,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    return template;
  }

  // Delete template
  async deleteTemplate(id: string, userId: string) {
    const template = await prisma.emailTemplate.findUnique({
      where: { id },
    });

    if (!template) {
      throw new Error('Template not found');
    }

    if (template.createdById !== userId) {
      throw new Error('You can only delete your own templates');
    }

    await prisma.emailTemplate.delete({
      where: { id },
    });

    return { message: 'Template deleted successfully' };
  }

  // Render template with variables
  async renderTemplate(templateId: string, variables: Record<string, string>) {
    const template = await this.getTemplateById(templateId);

    let subject = template.subject;
    let body = template.body;

    // Replace variables in subject and body
    Object.entries(variables).forEach(([key, value]) => {
      const placeholder = `{{${key}}}`;
      subject = subject.replace(new RegExp(placeholder, 'g'), value);
      body = body.replace(new RegExp(placeholder, 'g'), value);
    });

    return {
      subject,
      body,
      template: {
        id: template.id,
        name: template.name,
        category: template.category,
      },
    };
  }

  // Send email using template
  async sendEmail(data: SendEmailInput, userId: string) {
    // Render template
    const rendered = await this.renderTemplate(
      data.templateId,
      data.variables || {}
    );

    // In production, you would use a service like SendGrid, AWS SES, etc.
    // For now, we'll just log the email and create an activity record
    console.log('Email would be sent:', {
      to: data.to,
      subject: rendered.subject,
      body: rendered.body,
    });

    // Create activity log
    const activity = await prisma.activity.create({
      data: {
        action: 'email_sent',
        entityType: data.contactId
          ? 'contact'
          : data.companyId
            ? 'company'
            : 'deal',
        entityId: data.contactId || data.companyId || data.dealId || '',
        userId,
        contactId: data.contactId || null,
        companyId: data.companyId || null,
        dealId: data.dealId || null,
        metadata: {
          templateId: data.templateId,
          to: data.to,
          subject: rendered.subject,
        } as Prisma.JsonObject,
      },
    });

    return {
      message: 'Email sent successfully',
      emailPreview: rendered,
      activity,
    };
  }

  // Get template categories
  async getCategories() {
    const categories = await prisma.emailTemplate.findMany({
      select: { category: true },
      distinct: ['category'],
    });

    return categories.map((c) => c.category);
  }
}
