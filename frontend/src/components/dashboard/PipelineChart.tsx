import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DealsByStage } from "@/types/analytics.types";

interface PipelineChartProps {
  data: DealsByStage[];
}

const stageLabels: Record<string, string> = {
  lead: "Lead",
  qualified: "Qualified",
  proposal: "Proposal",
  negotiation: "Negotiation",
  closed_won: "Won",
  closed_lost: "Lost",
};

export default function PipelineChart({ data }: PipelineChartProps) {
  const formattedData = data.map((item) => ({
    ...item,
    stageName: stageLabels[item.stage] || item.stage,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Deal Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="stageName"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
            />
            <YAxis stroke="#888888" fontSize={12} tickLine={false} />
            <Tooltip
              formatter={(value: number, name: string) => {
                if (name === "count") return [value, "Deals"];
                return [`$${value.toLocaleString()}`, "Value"];
              }}
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
              }}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
