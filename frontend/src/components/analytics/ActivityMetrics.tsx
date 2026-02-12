import { useEffect, useState } from "react";
import { Activity, Phone, Mail, Calendar, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Loading } from "../shared/Loading";
import { ErrorMessage } from "../shared/ErrorMessage";

interface ActivityData {
  type: string;
  count: number;
  percentage: number;
  icon: any;
  color: string;
}

interface ActivityMetricsProps {
  startDate: string;
  endDate: string;
}

const ACTIVITY_TYPES = [
  { type: "Call", icon: Phone, color: "bg-blue-500" },
  { type: "Email", icon: Mail, color: "bg-green-500" },
  { type: "Meeting", icon: Calendar, color: "bg-purple-500" },
  { type: "Note", icon: MessageSquare, color: "bg-orange-500" },
];

export const ActivityMetrics = ({
  startDate,
  endDate,
}: ActivityMetricsProps) => {
  const [activities, setActivities] = useState<ActivityData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalActivities, setTotalActivities] = useState(0);

  useEffect(() => {
    fetchActivityData();
  }, [startDate, endDate]);

  const fetchActivityData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Mock activity data (replace with actual API call)
      const mockData = [
        { type: "Call", count: 145 },
        { type: "Email", count: 230 },
        { type: "Meeting", count: 87 },
        { type: "Note", count: 312 },
      ];

      const total = mockData.reduce((sum, item) => sum + item.count, 0);

      const activityData: ActivityData[] = mockData.map((item) => {
        const typeInfo = ACTIVITY_TYPES.find((t) => t.type === item.type);
        return {
          type: item.type,
          count: item.count,
          percentage: (item.count / total) * 100,
          icon: typeInfo?.icon || Activity,
          color: typeInfo?.color || "bg-gray-500",
        };
      });

      setActivities(activityData);
      setTotalActivities(total);
    } catch (err) {
      setError("Failed to load activity data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-purple-600" />
          Activity Metrics
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Donut Chart */}
        <div className="flex items-center justify-center mb-6">
          <div className="relative w-48 h-48">
            {/* Simple Donut representation */}
            <svg
              className="w-full h-full transform -rotate-90"
              viewBox="0 0 100 100"
            >
              {
                activities.reduce(
                  (acc, activity, index) => {
                    const offset = acc.offset;
                    const circumference = 2 * Math.PI * 40;
                    const strokeDasharray = `${(activity.percentage / 100) * circumference} ${circumference}`;
                    const strokeDashoffset = -offset;

                    acc.offset += (activity.percentage / 100) * circumference;
                    acc.elements.push(
                      <circle
                        key={activity.type}
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        className={activity.color.replace("bg-", "stroke-")}
                        strokeWidth="16"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                      />,
                    );

                    return acc;
                  },
                  { offset: 0, elements: [] as JSX.Element[] },
                ).elements
              }

              {/* Center circle */}
              <circle cx="50" cy="50" r="30" fill="white" />
            </svg>

            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-3xl font-bold text-gray-900">
                {totalActivities}
              </p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-3">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div
                key={activity.type}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${activity.color}`} />
                  <Icon className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">
                    {activity.type}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-900 font-semibold">
                    {activity.count}
                  </span>
                  <span className="text-sm text-gray-500 w-12 text-right">
                    {activity.percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-gray-600">Most Active</p>
            <p className="text-lg font-semibold text-gray-900">
              {activities.reduce(
                (max, a) => (a.count > max.count ? a : max),
                activities[0],
              )?.type || "N/A"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Avg per Day</p>
            <p className="text-lg font-semibold text-gray-900">
              {Math.round(totalActivities / 30)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
