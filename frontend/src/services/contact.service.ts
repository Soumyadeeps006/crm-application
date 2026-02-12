import api from "./api";
import {
  Contact,
  CreateContactData,
  UpdateContactData,
} from "@/types/contact.types";
import { PaginatedResponse, PaginationParams } from "@/types/common.types";

interface ContactQueryParams extends PaginationParams {
  search?: string;
  status?: string;
  companyId?: string;
  tags?: string[];
}

export const contactService = {
  /**
   * Get paginated list of contacts with optional filters
   */
  getAll: async (
    params?: ContactQueryParams,
  ): Promise<PaginatedResponse<Contact>> => {
    const { data } = await api.get("/contacts", { params });
    return data;
  },

  /**
   * Get a single contact by ID
   */
  getById: async (id: string): Promise<Contact> => {
    const { data } = await api.get(`/contacts/${id}`);
    return data.data;
  },

  /**
   * Create a new contact
   */
  create: async (contactData: CreateContactData): Promise<Contact> => {
    const { data } = await api.post("/contacts", contactData);
    return data.data;
  },

  /**
   * Update an existing contact
   */
  update: async (
    id: string,
    contactData: UpdateContactData,
  ): Promise<Contact> => {
    const { data } = await api.patch(`/contacts/${id}`, contactData);
    return data.data;
  },

  /**
   * Delete a contact
   */
  delete: async (id: string): Promise<void> => {
    await api.delete(`/contacts/${id}`);
  },

  /**
   * Bulk delete multiple contacts
   */
  bulkDelete: async (ids: string[]): Promise<void> => {
    await api.post("/contacts/bulk-delete", { ids });
  },

  /**
   * Export contacts to CSV or Excel
   */
  export: async (format: "csv" | "excel"): Promise<Blob> => {
    const { data } = await api.get(`/contacts/export/${format}`, {
      responseType: "blob",
    });
    return data;
  },

  /**
   * Search contacts by name or email
   */
  search: async (query: string, limit: number = 10): Promise<Contact[]> => {
    const { data } = await api.get("/contacts", {
      params: { search: query, limit },
    });
    return data.data;
  },
};

export default contactService;
