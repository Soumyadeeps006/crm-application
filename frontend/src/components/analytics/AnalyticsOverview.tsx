import { useEffect, useState } from "react";
import {
  DollarSign,
  Users,
  Briefcase,
  CheckSquare,
  Download,
} from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { analyticsService } from "../../services/analytics.service";
import { Button } from "../ui/button";
import { ErrorMessage } from "../shared/ErrorMessage";
import type { AnalyticsData } from "../../types/analytics.types";

interface AnalyticsOverviewProps {
  startDate: string;
  endDate: string;
  onExport?: () => void;
}

export const AnalyticsOverview = ({
  startDate,
  endDate,
  onExport,
}: AnalyticsOverviewProps) => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnalytics();
  }, [startDate, endDate]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await analyticsService.getAnalytics({ startDate, endDate });
      setAnalytics(data);
    } catch (err) {
      setError("Failed to load analytics data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-gray-100 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) return <ErrorMessage message={error} />;
  if (!analytics) return null;

  const metrics = [
    {
      title: "Total Revenue",
      value: `$${analytics.totalRevenue.toLocaleString()}`,
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
      iconColor: "text-green-500",
      description: "vs last period",
    },
    {
      title: "Total Contacts",
      value: analytics.totalContacts.toString(),
      change: "+56",
      trend: "up" as const,
      icon: Users,
      iconColor: "text-blue-500",
      description: "new this period",
    },
    {
      title: "Active Deals",
      value: analytics.totalDeals.toString(),
      change: "+8",
      trend: "up" as const,
      icon: Briefcase,
      iconColor: "text-purple-500",
      description: "in pipeline",
    },
    {
      title: "Completed Tasks",
      value: analytics.totalTasks.toString(),
      change: "-5",
      trend: "down" as const,
      icon: CheckSquare,
      iconColor: "text-orange-500",
      description: "pending",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Analytics Overview
          </h2>
          <p className="text-gray-600 mt-1">
            Track your performance and key metrics
          </p>
        </div>
        {onExport && (
          <Button onClick={onExport} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        )}
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <MetricsCard key={metric.title} {...metric} />
        ))}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
          <p className="text-sm font-medium text-blue-900">Conversion Rate</p>
          <p className="text-3xl font-bold text-blue-900 mt-2">
            {analytics.conversionRate?.toFixed(1) || 0}%
          </p>
          <p className="text-sm text-blue-700 mt-1">Deals won vs total</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
          <p className="text-sm font-medium text-green-900">Avg Deal Value</p>
          <p className="text-3xl font-bold text-green-900 mt-2">
            ${analytics.avgDealValue?.toLocaleString() || 0}
          </p>
          <p className="text-sm text-green-700 mt-1">Per closed deal</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
          <p className="text-sm font-medium text-purple-900">Pipeline Value</p>
          <p className="text-3xl font-bold text-purple-900 mt-2">
            ${analytics.pipelineValue?.toLocaleString() || 0}
          </p>
          <p className="text-sm text-purple-700 mt-1">Total in pipeline</p>
        </div>
      </div>
    </div>
  );
};
