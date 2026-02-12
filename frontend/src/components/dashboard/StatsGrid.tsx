import {
  Users,
  Building2,
  DollarSign,
  TrendingUp,
  CheckSquare,
} from "lucide-react";
import StatsCard from "./StatsCard";
import { OverviewStats } from "@/types/analytics.types";

interface StatsGridProps {
  stats: OverviewStats;
}

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      <StatsCard
        title="Total Contacts"
        value={stats.totalContacts.toLocaleString()}
        icon={Users}
        color="blue"
        trend={{ value: 12.5, isPositive: true }}
      />

      <StatsCard
        title="Companies"
        value={stats.totalCompanies.toLocaleString()}
        icon={Building2}
        color="green"
        trend={{ value: 8.2, isPositive: true }}
      />

      <StatsCard
        title="Active Deals"
        value={stats.totalDeals.toLocaleString()}
        icon={DollarSign}
        color="purple"
        trend={{ value: 15.3, isPositive: true }}
      />

      <StatsCard
        title="Total Revenue"
        value={`$${(stats.totalRevenue / 1000).toFixed(1)}k`}
        icon={TrendingUp}
        color="orange"
        trend={{ value: 23.1, isPositive: true }}
      />

      <StatsCard
        title="Active Tasks"
        value={stats.activeTasks.toLocaleString()}
        icon={CheckSquare}
        color="red"
      />
    </div>
  );
}
