import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import DealCard from "./DealCard";
import type { Deal } from "../../types";
import { formatCurrency } from "../../lib/utils";

interface DealColumnProps {
  stage: string;
  stageName: string;
  deals: Deal[];
  color: string;
  onAddDeal: (stage: string) => void;
  onEditDeal: (deal: Deal) => void;
  onDeleteDeal: (deal: Deal) => void;
  onDragStart: (e: React.DragEvent, deal: Deal) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, stage: string) => void;
}

const STAGE_COLORS: Record<string, string> = {
  lead: "bg-gray-100 text-gray-700 border-gray-300",
  qualified: "bg-blue-100 text-blue-700 border-blue-300",
  proposal: "bg-yellow-100 text-yellow-700 border-yellow-300",
  negotiation: "bg-orange-100 text-orange-700 border-orange-300",
  won: "bg-green-100 text-green-700 border-green-300",
  lost: "bg-red-100 text-red-700 border-red-300",
};

export default function DealColumn({
  stage,
  stageName,
  deals,
  color,
  onAddDeal,
  onEditDeal,
  onDeleteDeal,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}: DealColumnProps) {
  const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0);
  const count = deals.length;

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove("bg-primary/5", "border-primary");
    onDrop(e, stage);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add("bg-primary/5", "border-primary");
    onDragOver(e);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("bg-primary/5", "border-primary");
  };

  return (
    <div className="flex-shrink-0 w-80">
      {/* Column Header */}
      <div className="mb-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className={STAGE_COLORS[stage] || "bg-gray-100"}>
              {stageName}
            </Badge>
            <span className="text-sm font-medium text-muted-foreground">
              {count}
            </span>
          </div>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => onAddDeal(stage)}
            className="h-8 w-8 p-0"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <div className="text-sm font-semibold text-muted-foreground">
          {formatCurrency(totalValue)}
        </div>
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className="min-h-[500px] border-2 border-dashed rounded-lg p-3 transition-colors"
      >
        {deals.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-center">
            <p className="text-sm text-muted-foreground mb-2">No deals</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddDeal(stage)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Deal
            </Button>
          </div>
        ) : (
          <div className="space-y-0">
            {deals.map((deal) => (
              <DealCard
                key={deal.id}
                deal={deal}
                onEdit={onEditDeal}
                onDelete={onDeleteDeal}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
