import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import SearchInput from "../../components/shared/SearchInput";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import DealKanban from "../../components/deals/DealKanban";
import DealFilters from "../../components/deals/DealFilters";
import DealDialog from "../../components/deals/DealDialog";
import { dealService } from "../../services/deal.service";
import { companyService } from "../../services/company.service";
import { contactService } from "../../services/contact.service";
import { useDealStore } from "../../store/dealStore";
import { useToast } from "../../hooks/use-toast";
import type {
  Deal,
  Company,
  Contact,
  CreateDealData,
  UpdateDealData,
} from "../../types";

export default function DealsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<{
    companyId?: string;
    contactId?: string;
  }>({});
  const [companies, setCompanies] = useState<Company[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<Deal | undefined>();
  const [defaultStage, setDefaultStage] = useState<string>("lead");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [dealToDelete, setDealToDelete] = useState<Deal | null>(null);

  const { updateDealInStore, removeDealFromStore, addDealToStore } =
    useDealStore();
  const { toast } = useToast();

  // Load companies and contacts for form dropdowns
  useEffect(() => {
    const loadData = async () => {
      try {
        const [companiesData, contactsData] = await Promise.all([
          companyService.getAll({ limit: 100 }),
          contactService.getAll({ limit: 100 }),
        ]);
        setCompanies(companiesData.data);
        setContacts(contactsData.data);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load companies and contacts",
          variant: "destructive",
        });
      }
    };
    loadData();
  }, [toast]);

  const handleAddDeal = (stage: string = "lead") => {
    setSelectedDeal(undefined);
    setDefaultStage(stage);
    setDialogOpen(true);
  };

  const handleEditDeal = (deal: Deal) => {
    setSelectedDeal(deal);
    setDialogOpen(true);
  };

  const handleDeleteDeal = (deal: Deal) => {
    setDealToDelete(deal);
    setDeleteDialogOpen(true);
  };

  const handleSubmitDeal = async (data: CreateDealData | UpdateDealData) => {
    try {
      if (selectedDeal) {
        // Update existing deal
        const updatedDeal = await dealService.update(selectedDeal.id, data);
        updateDealInStore(updatedDeal);
        toast({
          title: "Success",
          description: "Deal updated successfully",
        });
      } else {
        // Create new deal
        const newDeal = await dealService.create(data);
        addDealToStore(newDeal);
        toast({
          title: "Success",
          description: "Deal created successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: selectedDeal
          ? "Failed to update deal"
          : "Failed to create deal",
        variant: "destructive",
      });
      throw error;
    }
  };

  const confirmDelete = async () => {
    if (!dealToDelete) return;

    try {
      await dealService.delete(dealToDelete.id);
      removeDealFromStore(dealToDelete.id);
      toast({
        title: "Success",
        description: "Deal deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete deal",
        variant: "destructive",
      });
    } finally {
      setDeleteDialogOpen(false);
      setDealToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Deals</h1>
          <p className="text-muted-foreground mt-1">
            Manage your sales pipeline and track opportunities
          </p>
        </div>
        <Button onClick={() => handleAddDeal()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Deal
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search deals..."
          />
        </div>
        <DealFilters
          companies={companies}
          contacts={contacts}
          filters={filters}
          onFilterChange={setFilters}
        />
      </div>

      {/* Kanban Board */}
      <DealKanban
        searchTerm={searchTerm}
        filters={filters}
        onAddDeal={handleAddDeal}
        onEditDeal={handleEditDeal}
        onDeleteDeal={handleDeleteDeal}
      />

      {/* Deal Dialog */}
      <DealDialog
        open={dialogOpen}
        deal={selectedDeal}
        companies={companies}
        contacts={contacts}
        defaultStage={defaultStage}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmitDeal}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Deal"
        description={`Are you sure you want to delete "${dealToDelete?.title}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteDialogOpen(false);
          setDealToDelete(null);
        }}
      />
    </div>
  );
}
