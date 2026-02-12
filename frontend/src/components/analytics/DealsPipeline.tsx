import { useEffect, useState } from "react";
import { Filter, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { dealService } from "../../services/deal.service";
import { Loading } from "../shared/Loading";
import { ErrorMessage } from "../shared/ErrorMessage";

interface PipelineStage {
  name: string;
  count: number;
  value: number;
  conversionRate: number;
}

interface DealsPipelineProps {
  startDate: string;
  endDate: string;
}

export const DealsPipeline = ({ startDate, endDate }: DealsPipelineProps) => {
  const [stages, setStages] = useState<PipelineStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalDeals, setTotalDeals] = useState(0);
  const [winRate, setWinRate] = useState(0);

  useEffect(() => {
    fetchPipelineData();
  }, [startDate, endDate]);

  const fetchPipelineData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch deals data
      const response = await dealService.getAll({ page: 1, limit: 1000 });

      // Group by stage and calculate metrics
      const stageGroups = new Map<string, { count: number; value: number }>();

      response.data.forEach((deal) => {
        const existing = stageGroups.get(deal.stage) || { count: 0, value: 0 };
        stageGroups.set(deal.stage, {
          count: existing.count + 1,
          value: existing.value + deal.value,
        });
      });

      // Define stage order
      const stageOrder = [
        "Lead",
        "Qualified",
        "Proposal",
        "Negotiation",
        "Won",
        "Lost",
      ];

      let previousCount = response.data.length;
      const pipelineStages: PipelineStage[] = stageOrder.map((stageName) => {
        const stageData = stageGroups.get(stageName) || { count: 0, value: 0 };
        const conversionRate =
          previousCount > 0 ? (stageData.count / previousCount) * 100 : 0;
        previousCount = stageData.count;

        return {
          name: stageName,
          count: stageData.count,
          value: stageData.value,
          conversionRate,
        };
      });

      setStages(pipelineStages);
      setTotalDeals(response.data.length);

      // Calculate win rate
      const wonStage = pipelineStages.find((s) => s.name === "Won");
      const lostStage = pipelineStages.find((s) => s.name === "Lost");
      const total = (wonStage?.count || 0) + (lostStage?.count || 0);
      const rate = total > 0 ? ((wonStage?.count || 0) / total) * 100 : 0;
      setWinRate(rate);
    } catch (err) {
      setError("Failed to load pipeline data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  const maxCount = Math.max(...stages.map((s) => s.count));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-blue-600" />
            Deals Pipeline
          </CardTitle>
          <div className="text-right">
            <p className="text-sm text-gray-600">Win Rate</p>
            <p className="text-2xl font-bold text-gray-900">
              {winRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Funnel Chart */}
        <div className="space-y-3">
          {stages.map((stage, index) => {
            const width = maxCount > 0 ? (stage.count / maxCount) * 100 : 0;
            const isWon = stage.name === "Won";
            const isLost = stage.name === "Lost";

            return (
              <div key={stage.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">
                    {stage.name}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-600">{stage.count} deals</span>
                    <span className="text-gray-500">
                      ${stage.value.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <div className="h-12 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 flex items-center justify-between px-4 ${
                        isWon
                          ? "bg-gradient-to-r from-green-400 to-green-600"
                          : isLost
                            ? "bg-gradient-to-r from-red-400 to-red-600"
                            : "bg-gradient-to-r from-blue-400 to-blue-600"
                      }`}
                      style={{
                        width: `${width}%`,
                        minWidth: stage.count > 0 ? "80px" : "0",
                      }}
                    >
                      {stage.count > 0 && (
                        <>
                          <span className="text-white font-semibold">
                            {stage.count}
                          </span>
                          {index > 0 && stage.conversionRate > 0 && (
                            <span className="text-white text-xs flex items-center gap-1">
                              <TrendingUp className="h-3 w-3" />
                              {stage.conversionRate.toFixed(0)}%
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pipeline Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-gray-600">Total Deals</p>
            <p className="text-lg font-semibold text-gray-900">{totalDeals}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Won Deals</p>
            <p className="text-lg font-semibold text-green-600">
              {stages.find((s) => s.name === "Won")?.count || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Avg Deal Value</p>
            <p className="text-lg font-semibold text-gray-900">
              $
              {totalDeals > 0
                ? (
                    stages.reduce((sum, s) => sum + s.value, 0) / totalDeals
                  ).toLocaleString(undefined, { maximumFractionDigits: 0 })
                : 0}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
