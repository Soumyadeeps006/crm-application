import { z } from 'zod';

export const createCompanySchema = z.object({
  name: z.string().min(1, 'Company name is required').max(100),
  industry: z.string().optional(),
  companySize: z
    .enum(['1-10', '11-50', '51-200', '201-500', '501+'])
    .optional(),
  website: z.string().url().optional(),
  phone: z.string().optional(),
  linkedin: z.string().url().optional(),
  twitter: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  annualRevenue: z.number().positive().optional(),
  status: z.enum(['prospect', 'customer', 'partner']).default('prospect'),
});

export const updateCompanySchema = z.object({
  name: z.string().min(1).max(100).optional(),
  industry: z.string().optional(),
  companySize: z
    .enum(['1-10', '11-50', '51-200', '201-500', '501+'])
    .optional(),
  website: z.string().url().optional(),
  phone: z.string().optional(),
  linkedin: z.string().url().optional(),
  twitter: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  annualRevenue: z.number().positive().optional(),
  status: z.enum(['prospect', 'customer', 'partner']).optional(),
});

export type CreateCompanyInput = z.infer<typeof createCompanySchema>;
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>;
