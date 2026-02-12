import { PrismaClient } from '@prisma/client';
import {
  SearchQueryInput,
  AdvancedSearchInput,
} from '../validators/search.validator';

const prisma = new PrismaClient();

export class SearchService {
  // Multi-entity search
  async globalSearch(data: SearchQueryInput, userId?: string) {
    const query = data.query.toLowerCase();
    const limit = data.limit || 10;
    const entities = data.entities || [
      'contact',
      'company',
      'deal',
      'task',
      'note',
    ];

    const results: any = {
      query: data.query,
      results: {},
      totalResults: 0,
    };

    // Search contacts
    if (entities.includes('contact')) {
      const contacts = await prisma.contact.findMany({
        where: {
          OR: [
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } },
            { email: { contains: query, mode: 'insensitive' } },
            { phone: { contains: query, mode: 'insensitive' } },
            { jobTitle: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: limit,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          jobTitle: true,
          company: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });
      results.results.contacts = contacts;
      results.totalResults += contacts.length;
    }

    // Search companies
    if (entities.includes('company')) {
      const companies = await prisma.company.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { industry: { contains: query, mode: 'insensitive' } },
            { website: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: limit,
        select: {
          id: true,
          name: true,
          industry: true,
          website: true,
          status: true,
        },
      });
      results.results.companies = companies;
      results.totalResults += companies.length;
    }

    // Search deals
    if (entities.includes('deal')) {
      const deals = await prisma.deal.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: limit,
        select: {
          id: true,
          title: true,
          value: true,
          stage: true,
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
        },
      });
      results.results.deals = deals;
      results.totalResults += deals.length;
    }

    // Search tasks
    if (entities.includes('task')) {
      const tasks = await prisma.task.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: limit,
        select: {
          id: true,
          title: true,
          status: true,
          priority: true,
          dueDate: true,
        },
      });
      results.results.tasks = tasks;
      results.totalResults += tasks.length;
    }

    // Search notes
    if (entities.includes('note')) {
      const notes = await prisma.note.findMany({
        where: {
          content: { contains: query, mode: 'insensitive' },
        },
        take: limit,
        select: {
          id: true,
          content: true,
          createdAt: true,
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
      });
      results.results.notes = notes;
      results.totalResults += notes.length;
    }

    return results;
  }

  // Advanced search with filters
  async advancedSearch(data: AdvancedSearchInput, userId?: string) {
    const entityType = data.entityType;

    if (!entityType) {
      throw new Error('Entity type is required for advanced search');
    }

    const page = data.page || 1;
    const limit = data.limit || 20;
    const skip = (page - 1) * limit;

    let results: any;
    let total: number;

    switch (entityType) {
      case 'contact':
        const contactWhere = this.buildContactFilters(data.query, data.filters);
        [results, total] = await Promise.all([
          prisma.contact.findMany({
            where: contactWhere,
            skip,
            take: limit,
            include: {
              company: {
                select: {
                  id: true,
                  name: true,
                },
              },
              assignedTo: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
            orderBy: this.buildOrderBy(data.sortBy, data.sortOrder),
          }),
          prisma.contact.count({ where: contactWhere }),
        ]);
        break;

      case 'company':
        const companyWhere = this.buildCompanyFilters(data.query, data.filters);
        [results, total] = await Promise.all([
          prisma.company.findMany({
            where: companyWhere,
            skip,
            take: limit,
            include: {
              assignedTo: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
            orderBy: this.buildOrderBy(data.sortBy, data.sortOrder),
          }),
          prisma.company.count({ where: companyWhere }),
        ]);
        break;

      case 'deal':
        const dealWhere = this.buildDealFilters(data.query, data.filters);
        [results, total] = await Promise.all([
          prisma.deal.findMany({
            where: dealWhere,
            skip,
            take: limit,
            include: {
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
              assignedTo: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
            orderBy: this.buildOrderBy(data.sortBy, data.sortOrder),
          }),
          prisma.deal.count({ where: dealWhere }),
        ]);
        break;

      case 'task':
        const taskWhere = this.buildTaskFilters(data.query, data.filters);
        [results, total] = await Promise.all([
          prisma.task.findMany({
            where: taskWhere,
            skip,
            take: limit,
            include: {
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
              assignedTo: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
            orderBy: this.buildOrderBy(data.sortBy, data.sortOrder),
          }),
          prisma.task.count({ where: taskWhere }),
        ]);
        break;

      case 'note':
        const noteWhere = this.buildNoteFilters(data.query, data.filters);
        [results, total] = await Promise.all([
          prisma.note.findMany({
            where: noteWhere,
            skip,
            take: limit,
            include: {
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
              createdBy: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
            orderBy: this.buildOrderBy(data.sortBy, data.sortOrder),
          }),
          prisma.note.count({ where: noteWhere }),
        ]);
        break;

      default:
        throw new Error('Invalid entity type');
    }

    return {
      results,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get search suggestions
  async getSearchSuggestions(query: string, limit: number = 5) {
    if (!query || query.length < 2) {
      return [];
    }

    const searchTerm = query.toLowerCase();

    const [contacts, companies, deals] = await Promise.all([
      prisma.contact.findMany({
        where: {
          OR: [
            { firstName: { contains: searchTerm, mode: 'insensitive' } },
            { lastName: { contains: searchTerm, mode: 'insensitive' } },
            { email: { contains: searchTerm, mode: 'insensitive' } },
          ],
        },
        take: limit,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      }),
      prisma.company.findMany({
        where: {
          name: { contains: searchTerm, mode: 'insensitive' },
        },
        take: limit,
        select: {
          id: true,
          name: true,
        },
      }),
      prisma.deal.findMany({
        where: {
          title: { contains: searchTerm, mode: 'insensitive' },
        },
        take: limit,
        select: {
          id: true,
          title: true,
        },
      }),
    ]);

    return {
      contacts: contacts.map((c) => ({
        id: c.id,
        type: 'contact',
        label: `${c.firstName} ${c.lastName}`,
        subtitle: c.email,
      })),
      companies: companies.map((c) => ({
        id: c.id,
        type: 'company',
        label: c.name,
      })),
      deals: deals.map((d) => ({
        id: d.id,
        type: 'deal',
        label: d.title,
      })),
    };
  }

  // Helper methods for building filters
  private buildContactFilters(query?: string, filters?: Record<string, any>) {
    const where: any = {};

    if (query) {
      where.OR = [
        { firstName: { contains: query, mode: 'insensitive' } },
        { lastName: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
        { phone: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (filters) {
      if (filters.status) where.status = filters.status;
      if (filters.companyId) where.companyId = filters.companyId;
      if (filters.assignedToId) where.assignedToId = filters.assignedToId;
      if (filters.source) where.source = filters.source;
    }

    return where;
  }

  private buildCompanyFilters(query?: string, filters?: Record<string, any>) {
    const where: any = {};

    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { industry: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (filters) {
      if (filters.status) where.status = filters.status;
      if (filters.industry) where.industry = filters.industry;
      if (filters.assignedToId) where.assignedToId = filters.assignedToId;
    }

    return where;
  }

  private buildDealFilters(query?: string, filters?: Record<string, any>) {
    const where: any = {};

    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (filters) {
      if (filters.stage) where.stage = filters.stage;
      if (filters.contactId) where.contactId = filters.contactId;
      if (filters.companyId) where.companyId = filters.companyId;
      if (filters.assignedToId) where.assignedToId = filters.assignedToId;
      if (filters.minValue) where.value = { gte: parseFloat(filters.minValue) };
      if (filters.maxValue)
        where.value = { ...where.value, lte: parseFloat(filters.maxValue) };
    }

    return where;
  }

  private buildTaskFilters(query?: string, filters?: Record<string, any>) {
    const where: any = {};

    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (filters) {
      if (filters.status) where.status = filters.status;
      if (filters.priority) where.priority = filters.priority;
      if (filters.assignedToId) where.assignedToId = filters.assignedToId;
      if (filters.contactId) where.contactId = filters.contactId;
      if (filters.companyId) where.companyId = filters.companyId;
      if (filters.dealId) where.dealId = filters.dealId;
    }

    return where;
  }

  private buildNoteFilters(query?: string, filters?: Record<string, any>) {
    const where: any = {};

    if (query) {
      where.content = { contains: query, mode: 'insensitive' };
    }

    if (filters) {
      if (filters.contactId) where.contactId = filters.contactId;
      if (filters.companyId) where.companyId = filters.companyId;
      if (filters.dealId) where.dealId = filters.dealId;
      if (filters.createdById) where.createdById = filters.createdById;
    }

    return where;
  }

  private buildOrderBy(sortBy?: string, sortOrder: 'asc' | 'desc' = 'desc') {
    if (!sortBy) {
      return { createdAt: sortOrder };
    }

    return { [sortBy]: sortOrder };
  }
}
