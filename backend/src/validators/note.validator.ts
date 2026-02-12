import { z } from 'zod';

export const createNoteSchema = z
  .object({
    content: z.string().min(1, 'Note content is required'),
    contactId: z.string().uuid().optional(),
    companyId: z.string().uuid().optional(),
    dealId: z.string().uuid().optional(),
  })
  .refine((data) => data.contactId || data.companyId || data.dealId, {
    message:
      'Note must be associated with at least one entity (contact, company, or deal)',
  });

export const updateNoteSchema = z.object({
  content: z.string().min(1).optional(),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
