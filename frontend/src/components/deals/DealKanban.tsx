import { useEffect, useState } from "react";
import { useDealStore } from "../../store/dealStore";
import DealColumn from "./DealColumn";
import Loading from "../shared/Loading";
import ErrorMessage from "../shared/ErrorMessage";
import type { Deal } from "../../types";
import { useToast } from "../../hooks/use-toast";

interface DealKanbanProps {
  searchTerm: string;
  filters: {
    companyId?: string;
    contactId?: string;
  };
  onAddDeal: (stage: string) => void;
  onEditDeal: (deal: Deal) => void;
  onDeleteDeal: (deal: Deal) => void;
}

const PIPELINE_STAGES = [
  { id: "lead", name: "Lead", color: "gray" },
  { id: "qualified", name: "Qualified", color: "blue" },
  { id: "proposal", name: "Proposal", color: "yellow" },
  { id: "negotiation", name: "Negotiation", color: "orange" },
  { id: "won", name: "Won", color: "green" },
  { id: "lost", name: "Lost", color: "red" },
];

export default function DealKanban({
  searchTerm,
  filters,
  onAddDeal,
  onEditDeal,
  onDeleteDeal,
}: DealKanbanProps) {
  const { dealsByStage, loading, error, loadDeals, moveDeal, setError } =
    useDealStore();
  const { toast } = useToast();
  const [draggedDeal, setDraggedDeal] = useState<Deal | null>(null);

  // Load deals on mount
  useEffect(() => {
    loadDeals();
  }, [loadDeals]);

  // Filter deals based on search and filters
  const filterDeals = (deals: Deal[]): Deal[] => {
    return deals.filter((deal) => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
          deal.title.toLowerCase().includes(searchLower) ||
          deal.company?.name.toLowerCase().includes(searchLower) ||
          deal.contact?.name.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Company filter
      if (filters.companyId && deal.companyId !== filters.companyId) {
        return false;
      }

      // Contact filter
      if (filters.contactId && deal.contactId !== filters.contactId) {
        return false;
      }

      return true;
    });
  };

  const handleDragStart = (e: React.DragEvent, deal: Deal) => {
    setDraggedDeal(deal);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", e.currentTarget.innerHTML);
  };

  const handleDragEnd = () => {
    setDraggedDeal(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (e: React.DragEvent, toStage: string) => {
    e.preventDefault();

    if (!draggedDeal) return;

    const fromStage = draggedDeal.stage;

    if (fromStage === toStage) {
      setDraggedDeal(null);
      return;
    }

    try {
      await moveDeal(draggedDeal.id, fromStage, toStage);

      toast({
        title: "Deal updated",
        description: `Moved to ${PIPELINE_STAGES.find((s) => s.id === toStage)?.name}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update deal stage",
        variant: "destructive",
      });
    } finally {
      setDraggedDeal(null);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Failed to load deals"
        message={error}
        onRetry={() => {
          setError(null);
          loadDeals();
        }}
      />
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-max">
        {PIPELINE_STAGES.map((stage) => {
          const stageDeals = dealsByStage[stage.id] || [];
          const filteredDeals = filterDeals(stageDeals);

          return (
            <DealColumn
              key={stage.id}
              stage={stage.id}
              stageName={stage.name}
              deals={filteredDeals}
              color={stage.color}
              onAddDeal={onAddDeal}
              onEditDeal={onEditDeal}
              onDeleteDeal={onDeleteDeal}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            />
          );
        })}
      </div>
    </div>
  );
}
