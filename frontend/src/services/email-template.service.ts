import api from "./api";
import type {
  EmailTemplate,
  CreateEmailTemplateData,
  UpdateEmailTemplateData,
  PaginatedResponse,
  PaginationParams,
  SendEmailData,
} from "../types/email-template.types";

export const emailTemplateService = {
  /**
   * Get all email templates with pagination
   */
  getAll: async (
    params?: PaginationParams,
  ): Promise<PaginatedResponse<EmailTemplate>> => {
    const response = await api.get("/email-templates", { params });
    return response.data;
  },

  /**
   * Get single email template by ID
   */
  getById: async (id: string): Promise<EmailTemplate> => {
    const response = await api.get(`/email-templates/${id}`);
    return response.data;
  },

  /**
   * Create new email template
   */
  create: async (
    templateData: CreateEmailTemplateData,
  ): Promise<EmailTemplate> => {
    const response = await api.post("/email-templates", templateData);
    return response.data;
  },

  /**
   * Update existing email template
   */
  update: async (
    id: string,
    templateData: UpdateEmailTemplateData,
  ): Promise<EmailTemplate> => {
    const response = await api.put(`/email-templates/${id}`, templateData);
    return response.data;
  },

  /**
   * Delete email template
   */
  delete: async (id: string): Promise<void> => {
    await api.delete(`/email-templates/${id}`);
  },

  /**
   * Bulk delete email templates
   */
  bulkDelete: async (ids: string[]): Promise<void> => {
    await api.post("/email-templates/bulk-delete", { ids });
  },

  /**
   * Send email using template
   */
  sendEmail: async (
    templateId: string,
    recipients: string[],
    variables?: Record<string, any>,
  ): Promise<void> => {
    const data: SendEmailData = {
      templateId,
      recipients,
      variables: variables || {},
    };
    await api.post("/email-templates/send", data);
  },

  /**
   * Preview template with variables replaced
   */
  previewTemplate: async (
    templateId: string,
    variables?: Record<string, any>,
  ): Promise<{ subject: string; body: string }> => {
    const response = await api.post(`/email-templates/${templateId}/preview`, {
      variables: variables || {},
    });
    return response.data;
  },

  /**
   * Duplicate an existing template
   */
  duplicate: async (id: string): Promise<EmailTemplate> => {
    const response = await api.post(`/email-templates/${id}/duplicate`);
    return response.data;
  },

  /**
   * Search templates by name or subject
   */
  search: async (
    query: string,
    params?: PaginationParams,
  ): Promise<PaginatedResponse<EmailTemplate>> => {
    const response = await api.get("/email-templates/search", {
      params: { ...params, q: query },
    });
    return response.data;
  },

  /**
   * Get templates by category
   */
  getByCategory: async (
    category: string,
    params?: PaginationParams,
  ): Promise<PaginatedResponse<EmailTemplate>> => {
    const response = await api.get("/email-templates", {
      params: { ...params, category },
    });
    return response.data;
  },
};
