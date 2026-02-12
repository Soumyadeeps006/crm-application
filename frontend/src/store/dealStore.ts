import { create } from "zustand";
import { dealService } from "../services/deal.service";
import type { Deal } from "../types";

interface DealStore {
  // State
  dealsByStage: Record<string, Deal[]>;
  loading: boolean;
  error: string | null;

  // Actions
  loadDeals: () => Promise<void>;
  moveDeal: (
    dealId: string,
    fromStage: string,
    toStage: string,
  ) => Promise<void>;
  updateDealInStore: (deal: Deal) => void;
  removeDealFromStore: (dealId: string) => void;
  addDealToStore: (deal: Deal) => void;
  setError: (error: string | null) => void;
}

const PIPELINE_STAGES = [
  "lead",
  "qualified",
  "proposal",
  "negotiation",
  "won",
  "lost",
];

export const useDealStore = create<DealStore>((set, get) => ({
  dealsByStage: {},
  loading: false,
  error: null,

  /**
   * Load all deals and organize by stage
   */
  loadDeals: async () => {
    set({ loading: true, error: null });

    try {
      // Load deals for all stages in parallel
      const dealsPromises = PIPELINE_STAGES.map((stage) =>
        dealService.getByStage(stage).catch(() => []),
      );

      const dealsArrays = await Promise.all(dealsPromises);

      // Organize deals by stage
      const dealsByStage: Record<string, Deal[]> = {};
      PIPELINE_STAGES.forEach((stage, index) => {
        dealsByStage[stage] = dealsArrays[index];
      });

      set({ dealsByStage, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to load deals",
        loading: false,
      });
    }
  },

  /**
   * Move deal from one stage to another (drag & drop)
   */
  moveDeal: async (dealId: string, fromStage: string, toStage: string) => {
    if (fromStage === toStage) return;

    const { dealsByStage } = get();

    // Find the deal
    const deal = dealsByStage[fromStage]?.find((d) => d.id === dealId);
    if (!deal) return;

    // Optimistic update
    const newDealsByStage = { ...dealsByStage };
    newDealsByStage[fromStage] = dealsByStage[fromStage].filter(
      (d) => d.id !== dealId,
    );
    newDealsByStage[toStage] = [
      ...(dealsByStage[toStage] || []),
      { ...deal, stage: toStage },
    ];

    set({ dealsByStage: newDealsByStage });

    try {
      // Persist to backend
      await dealService.updateStage(dealId, toStage);
    } catch (error) {
      // Revert on error
      set({ dealsByStage });
      set({
        error:
          error instanceof Error
            ? error.message
            : "Failed to update deal stage",
      });
      throw error;
    }
  },

  /**
   * Update deal in store after edit
   */
  updateDealInStore: (updatedDeal: Deal) => {
    const { dealsByStage } = get();
    const newDealsByStage = { ...dealsByStage };

    // Find and update the deal in its current stage
    Object.keys(newDealsByStage).forEach((stage) => {
      const dealIndex = newDealsByStage[stage].findIndex(
        (d) => d.id === updatedDeal.id,
      );
      if (dealIndex !== -1) {
        // If stage changed, move the deal
        if (stage !== updatedDeal.stage) {
          newDealsByStage[stage] = newDealsByStage[stage].filter(
            (d) => d.id !== updatedDeal.id,
          );
          newDealsByStage[updatedDeal.stage] = [
            ...(newDealsByStage[updatedDeal.stage] || []),
            updatedDeal,
          ];
        } else {
          // Update in place
          newDealsByStage[stage][dealIndex] = updatedDeal;
        }
      }
    });

    set({ dealsByStage: newDealsByStage });
  },

  /**
   * Remove deal from store after delete
   */
  removeDealFromStore: (dealId: string) => {
    const { dealsByStage } = get();
    const newDealsByStage = { ...dealsByStage };

    Object.keys(newDealsByStage).forEach((stage) => {
      newDealsByStage[stage] = newDealsByStage[stage].filter(
        (d) => d.id !== dealId,
      );
    });

    set({ dealsByStage: newDealsByStage });
  },

  /**
   * Add new deal to store
   */
  addDealToStore: (deal: Deal) => {
    const { dealsByStage } = get();
    const newDealsByStage = { ...dealsByStage };

    if (!newDealsByStage[deal.stage]) {
      newDealsByStage[deal.stage] = [];
    }

    newDealsByStage[deal.stage] = [...newDealsByStage[deal.stage], deal];
    set({ dealsByStage: newDealsByStage });
  },

  /**
   * Set error message
   */
  setError: (error: string | null) => {
    set({ error });
  },
}));
