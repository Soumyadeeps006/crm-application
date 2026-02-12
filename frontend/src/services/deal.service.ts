import api from "./api";
import type {
  Deal,
  CreateDealData,
  UpdateDealData,
  PaginatedResponse,
  PaginationParams,
} from "../types";

interface DealFilters extends PaginationParams {
  stage?: string;
  contactId?: string;
  companyId?: string;
  search?: string;
}

interface PipelineStats {
  totalDeals: number;
  totalValue: number;
  averageValue: number;
  byStage: {
    stage: string;
    count: number;
    totalValue: number;
  }[];
}

export const dealService = {
  /**
   * Get all deals with optional filters
   */
  getAll: async (params?: DealFilters): Promise<PaginatedResponse<Deal>> => {
    const response = await api.get<PaginatedResponse<Deal>>("/deals", {
      params,
    });
    return response.data;
  },

  /**
   * Get single deal by ID
   */
  getById: async (id: string): Promise<Deal> => {
    const response = await api.get<Deal>(`/deals/${id}`);
    return response.data;
  },

  /**
   * Create new deal
   */
  create: async (dealData: CreateDealData): Promise<Deal> => {
    const response = await api.post<Deal>("/deals", dealData);
    return response.data;
  },

  /**
   * Update existing deal
   */
  update: async (id: string, dealData: UpdateDealData): Promise<Deal> => {
    const response = await api.put<Deal>(`/deals/${id}`, dealData);
    return response.data;
  },

  /**
   * Update deal stage (for drag & drop in Kanban)
   */
  updateStage: async (id: string, stage: string): Promise<Deal> => {
    const response = await api.patch<Deal>(`/deals/${id}/stage`, { stage });
    return response.data;
  },

  /**
   * Delete deal
   */
  delete: async (id: string): Promise<void> => {
    await api.delete(`/deals/${id}`);
  },

  /**
   * Bulk delete deals
   */
  bulkDelete: async (ids: string[]): Promise<void> => {
    await api.post("/deals/bulk-delete", { ids });
  },

  /**
   * Get deals by stage (for Kanban columns)
   */
  getByStage: async (stage: string): Promise<Deal[]> => {
    const response = await api.get<Deal[]>("/deals", {
      params: { stage, limit: 100 },
    });
    return Array.isArray(response.data)
      ? response.data
      : (response.data as any).data || [];
  },

  /**
   * Get pipeline statistics
   */
  getPipelineStats: async (): Promise<PipelineStats> => {
    const response = await api.get<PipelineStats>("/deals/stats/pipeline");
    return response.data;
  },
};
