import { useState } from "react";
import {
  MoreVertical,
  DollarSign,
  User,
  Calendar,
  Building2,
  TrendingUp,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import type { Deal } from "../../types";
import { formatCurrency, formatDate } from "../../lib/utils";

interface DealCardProps {
  deal: Deal;
  onEdit: (deal: Deal) => void;
  onDelete: (deal: Deal) => void;
  onDragStart: (e: React.DragEvent, deal: Deal) => void;
  onDragEnd: (e: React.DragEvent) => void;
}

const PRIORITY_COLORS = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-red-100 text-red-700",
};

export default function DealCard({
  deal,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}: DealCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    onDragStart(e, deal);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
    onDragEnd(e);
  };

  const probability = deal.probability || 0;

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        bg-white border rounded-lg p-4 mb-3 cursor-move transition-all
        hover:shadow-md hover:border-primary/50
        ${isDragging ? "opacity-50 rotate-2" : "opacity-100"}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm truncate mb-1">{deal.title}</h4>
          {deal.company && (
            <div className="flex items-center text-xs text-muted-foreground">
              <Building2 className="h-3 w-3 mr-1" />
              <span className="truncate">{deal.company.name}</span>
            </div>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(deal)}>
              Edit Deal
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(deal)}
              className="text-destructive"
            >
              Delete Deal
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Deal Value */}
      <div className="flex items-center mb-3 text-lg font-semibold text-primary">
        <DollarSign className="h-4 w-4 mr-1" />
        {formatCurrency(deal.value)}
      </div>

      {/* Contact */}
      {deal.contact && (
        <div className="flex items-center text-xs text-muted-foreground mb-2">
          <User className="h-3 w-3 mr-1" />
          <span className="truncate">{deal.contact.name}</span>
        </div>
      )}

      {/* Close Date */}
      {deal.expectedCloseDate && (
        <div className="flex items-center text-xs text-muted-foreground mb-3">
          <Calendar className="h-3 w-3 mr-1" />
          <span>Close: {formatDate(deal.expectedCloseDate)}</span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center text-muted-foreground">
            <TrendingUp className="h-3 w-3 mr-1" />
            <span>Probability</span>
          </div>
          <span className="font-medium">{probability}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary rounded-full h-2 transition-all"
            style={{ width: `${probability}%` }}
          />
        </div>
      </div>

      {/* Tags */}
      {deal.tags && deal.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3">
          {deal.tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {deal.tags.length > 2 && (
            <Badge variant="secondary" className="text-xs">
              +{deal.tags.length - 2}
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
