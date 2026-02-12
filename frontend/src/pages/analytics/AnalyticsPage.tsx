import { useState } from "react";
import { AnalyticsOverview } from "../../components/analytics/AnalyticsOverview";
import {
  DateRangePicker,
  DateRange,
} from "../../components/analytics/DateRangePicker";
import { RevenueAnalytics } from "../../components/analytics/RevenueAnalytics";
import { DealsPipeline } from "../../components/analytics/DealsPipeline";
import { ActivityMetrics } from "../../components/analytics/ActivityMetrics";
import { BarChart3 } from "lucide-react";

const getDefaultDateRange = (): DateRange => {
  const today = new Date();
  const last30Days = new Date(today);
  last30Days.setDate(last30Days.getDate() - 30);

  return {
    startDate: last30Days.toISOString().split("T")[0],
    endDate: today.toISOString().split("T")[0],
    preset: "last30days",
  };
};

export const AnalyticsPage = () => {
  const [dateRange, setDateRange] = useState<DateRange>(getDefaultDateRange());

  const handleExportData = () => {
    // In a real app, this would export analytics data to CSV/Excel
    alert("Export functionality will be implemented here");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            Analytics
          </h1>
          <p className="text-gray-600 mt-1">
            Track your performance and gain insights into your business
          </p>
        </div>
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </div>

      {/* Overview Section */}
      <AnalyticsOverview
        startDate={dateRange.startDate}
        endDate={dateRange.endDate}
        onExport={handleExportData}
      />

      {/* Revenue Analytics */}
      <RevenueAnalytics
        startDate={dateRange.startDate}
        endDate={dateRange.endDate}
      />

      {/* Pipeline and Activity Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DealsPipeline
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
        />
        <ActivityMetrics
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
        />
      </div>

      {/* Additional Insights Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          📊 Key Insights
        </h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>
            • Revenue is trending upward with a 12.5% increase compared to the
            previous period
          </li>
          <li>
            • Your deal pipeline shows a strong conversion rate from Lead to
            Qualified stage
          </li>
          <li>
            • Email activities are the most common interaction type with your
            contacts
          </li>
          <li>
            • Consider focusing on deals in the Negotiation stage to improve win
            rates
          </li>
        </ul>
      </div>
    </div>
  );
};
