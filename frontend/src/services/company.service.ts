import api from "./api";
import {
  Company,
  CreateCompanyData,
  UpdateCompanyData,
} from "@/types/company.types";
import { PaginatedResponse, PaginationParams } from "@/types/common.types";

interface CompanyQueryParams extends PaginationParams {
  search?: string;
  industry?: string;
  country?: string;
  size?: string;
}

export const companyService = {
  /**
   * Get paginated list of companies with optional filters
   */
  getAll: async (
    params?: CompanyQueryParams,
  ): Promise<PaginatedResponse<Company>> => {
    const { data } = await api.get("/companies", { params });
    return data;
  },

  /**
   * Get a single company by ID
   */
  getById: async (id: string): Promise<Company> => {
    const { data } = await api.get(`/companies/${id}`);
    return data.data;
  },

  /**
   * Create a new company
   */
  create: async (companyData: CreateCompanyData): Promise<Company> => {
    const { data } = await api.post("/companies", companyData);
    return data.data;
  },

  /**
   * Update an existing company
   */
  update: async (
    id: string,
    companyData: UpdateCompanyData,
  ): Promise<Company> => {
    const { data } = await api.patch(`/companies/${id}`, companyData);
    return data.data;
  },

  /**
   * Delete a company
   */
  delete: async (id: string): Promise<void> => {
    await api.delete(`/companies/${id}`);
  },

  /**
   * Bulk delete multiple companies
   */
  bulkDelete: async (ids: string[]): Promise<void> => {
    await api.post("/companies/bulk-delete", { ids });
  },

  /**
   * Search companies by name or website
   */
  search: async (query: string, limit: number = 10): Promise<Company[]> => {
    const { data } = await api.get("/companies", {
      params: { search: query, limit },
    });
    return data.data;
  },

  /**
   * Get company statistics
   */
  getStats: async (
    id: string,
  ): Promise<{
    contactsCount: number;
    dealsCount: number;
    totalRevenue: number;
    activeDeals: number;
  }> => {
    const { data } = await api.get(`/companies/${id}/stats`);
    return data.data;
  },
};

export default companyService;
