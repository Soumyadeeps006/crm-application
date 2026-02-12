export interface OverviewStats {
  totalContacts: number;
  totalCompanies: number;
  totalDeals: number;
  totalRevenue: number;
  activeTasks: number;
}

export interface RevenueByMonth {
  month: string;
  revenue: number;
  deals: number;
}

export interface DealsByStage {
  stage: string;
  count: number;
  value: number;
}

export interface TopPerformers {
  userId: string;
  userName: string;
  dealsWon: number;
  totalRevenue: number;
}

export interface AnalyticsData {
  overview: OverviewStats;
  revenueByMonth: RevenueByMonth[];
  dealsByStage: DealsByStage[];
  topPerformers: TopPerformers[];
}
