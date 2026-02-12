import { z } from 'zod';

export const searchQuerySchema = z.object({
  query: z.string().min(1, 'Search query is required'),
  entities: z
    .array(z.enum(['contact', 'company', 'deal', 'task', 'note']))
    .optional(),
  limit: z.number().int().min(1).max(50).optional().default(10),
  offset: z.number().int().min(0).optional().default(0),
});

export const advancedSearchSchema = z.object({
  query: z.string().optional(),
  entityType: z.enum(['contact', 'company', 'deal', 'task', 'note']).optional(),
  filters: z.record(z.any()).optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20),
});

export type SearchQueryInput = z.infer<typeof searchQuerySchema>;
export type AdvancedSearchInput = z.infer<typeof advancedSearchSchema>;
