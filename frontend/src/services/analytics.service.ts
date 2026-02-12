import api from "./api";
import { AnalyticsData, OverviewStats } from "@/types/analytics.types";

export const analyticsService = {
  getOverview: async (params?: {
    startDate?: string;
    endDate?: string;
  }): Promise<OverviewStats> => {
    const { data } = await api.get("/analytics/overview", { params });
    return data.data;
  },

  getAnalytics: async (params?: {
    startDate?: string;
    endDate?: string;
  }): Promise<AnalyticsData> => {
    const { data } = await api.get("/analytics", { params });
    return data.data;
  },

  getRevenueByMonth: async (year?: number) => {
    const { data } = await api.get("/analytics/revenue-by-month", {
      params: { year },
    });
    return data.data;
  },

  getDealsByStage: async () => {
    const { data } = await api.get("/analytics/deals-by-stage");
    return data.data;
  },

  getTopPerformers: async (params?: {
    limit?: number;
    startDate?: string;
    endDate?: string;
  }) => {
    const { data } = await api.get("/analytics/top-performers", { params });
    return data.data;
  },
};
