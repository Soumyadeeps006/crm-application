import { useEffect, useState } from "react";
import { TrendingUp, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { analyticsService } from "../../services/analytics.service";
import { Loading } from "../shared/Loading";
import { ErrorMessage } from "../shared/ErrorMessage";

interface RevenueData {
  date: string;
  revenue: number;
}

interface RevenueAnalyticsProps {
  startDate: string;
  endDate: string;
}

export const RevenueAnalytics = ({
  startDate,
  endDate,
}: RevenueAnalyticsProps) => {
  const [data, setData] = useState<RevenueData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [growth, setGrowth] = useState(0);

  useEffect(() => {
    fetchRevenueData();
  }, [startDate, endDate]);

  const fetchRevenueData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch analytics data
      const response = await analyticsService.getAnalytics({
        startDate,
        endDate,
      });

      // Generate revenue trend data (mock for now)
      const revenueData: RevenueData[] = [];
      const days = Math.ceil(
        (new Date(endDate).getTime() - new Date(startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      );

      for (let i = 0; i <= days; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        revenueData.push({
          date: date.toISOString().split("T")[0],
          revenue: Math.random() * 10000 + 5000, // Mock data
        });
      }

      setData(revenueData);

      // Calculate totals
      const total = revenueData.reduce((sum, item) => sum + item.revenue, 0);
      setTotalRevenue(total);

      // Calculate growth (mock)
      setGrowth(12.5);
    } catch (err) {
      setError("Failed to load revenue data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  const maxRevenue = Math.max(...data.map((d) => d.revenue));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Revenue Analytics
          </CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">
              $
              {totalRevenue.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </p>
            <p className="text-sm text-green-600 flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />+{growth}% from previous period
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Simple Bar Chart */}
        <div className="space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-xs text-gray-500 w-24">
                {new Date(item.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                  style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
                >
                  <span className="text-xs font-medium text-white">
                    $
                    {item.revenue.toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-gray-600">Average Daily</p>
            <p className="text-lg font-semibold text-gray-900">
              $
              {(totalRevenue / data.length).toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Highest Day</p>
            <p className="text-lg font-semibold text-gray-900">
              $
              {maxRevenue.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-lg font-semibold text-gray-900">
              $
              {totalRevenue.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
