import { z } from 'zod';

export const createDealSchema = z.object({
  title: z.string().min(1, 'Deal title is required').max(200),
  description: z.string().optional(),
  value: z.number().positive('Deal value must be positive'),
  stage: z
    .enum([
      'qualification',
      'proposal',
      'negotiation',
      'closed-won',
      'closed-lost',
    ])
    .default('qualification'),
  probability: z.number().min(0).max(100).default(0),
  expectedCloseDate: z.string().datetime().optional(),
  actualCloseDate: z.string().datetime().optional(),
  source: z.string().optional(),
  notes: z.string().optional(),
  contactId: z.string().uuid().optional(),
  companyId: z.string().uuid().optional(),
});

export const updateDealSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().optional(),
  value: z.number().positive().optional(),
  stage: z
    .enum([
      'qualification',
      'proposal',
      'negotiation',
      'closed-won',
      'closed-lost',
    ])
    .optional(),
  probability: z.number().min(0).max(100).optional(),
  expectedCloseDate: z.string().datetime().optional(),
  actualCloseDate: z.string().datetime().optional(),
  source: z.string().optional(),
  notes: z.string().optional(),
  contactId: z.string().uuid().optional(),
  companyId: z.string().uuid().optional(),
});

export type CreateDealInput = z.infer<typeof createDealSchema>;
export type UpdateDealInput = z.infer<typeof updateDealSchema>;
