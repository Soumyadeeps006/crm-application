import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";

interface Activity {
  id: string;
  type: string;
  description: string;
  createdAt: string;
  user: {
    firstName: string;
    lastName: string;
  };
}

interface RecentActivitiesProps {
  activities: Activity[];
}

const activityColors: Record<string, string> = {
  contact_created: "bg-blue-100 text-blue-600",
  deal_won: "bg-green-100 text-green-600",
  task_completed: "bg-purple-100 text-purple-600",
  email_sent: "bg-orange-100 text-orange-600",
  note_added: "bg-gray-100 text-gray-600",
};

export default function RecentActivities({
  activities,
}: RecentActivitiesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              No recent activities
            </p>
          ) : (
            activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activityColors[activity.type] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  <span className="text-xs font-medium">
                    {activity.user.firstName[0]}
                    {activity.user.lastName[0]}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">
                      {activity.user.firstName} {activity.user.lastName}
                    </span>{" "}
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNow(new Date(activity.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
