import { z } from 'zod';

export const analyticsQuerySchema = z.object({
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  userId: z.string().uuid().optional(),
  groupBy: z.enum(['day', 'week', 'month', 'quarter', 'year']).optional(),
});

export const dashboardQuerySchema = z.object({
  period: z
    .enum(['today', 'week', 'month', 'quarter', 'year', 'all'])
    .optional()
    .default('month'),
});

export type AnalyticsQueryInput = z.infer<typeof analyticsQuerySchema>;
export type DashboardQueryInput = z.infer<typeof dashboardQuerySchema>;
