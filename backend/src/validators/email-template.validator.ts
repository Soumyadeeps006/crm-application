import { z } from 'zod';

export const createEmailTemplateSchema = z.object({
  name: z.string().min(1, 'Template name is required'),
  subject: z.string().min(1, 'Subject is required'),
  body: z.string().min(1, 'Body is required'),
  category: z.string().optional().default('general'),
  isActive: z.boolean().optional().default(true),
  variables: z.record(z.string()).optional(),
});

export const updateEmailTemplateSchema = z.object({
  name: z.string().min(1).optional(),
  subject: z.string().min(1).optional(),
  body: z.string().min(1).optional(),
  category: z.string().optional(),
  isActive: z.boolean().optional(),
  variables: z.record(z.string()).optional(),
});

export const sendEmailSchema = z.object({
  templateId: z.string().uuid(),
  to: z.string().email(),
  variables: z.record(z.string()).optional(),
  contactId: z.string().uuid().optional(),
  companyId: z.string().uuid().optional(),
  dealId: z.string().uuid().optional(),
});

export type CreateEmailTemplateInput = z.infer<
  typeof createEmailTemplateSchema
>;
export type UpdateEmailTemplateInput = z.infer<
  typeof updateEmailTemplateSchema
>;
export type SendEmailInput = z.infer<typeof sendEmailSchema>;
