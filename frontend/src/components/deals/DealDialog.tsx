import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import DealForm from "./DealForm";
import type {
  Deal,
  Company,
  Contact,
  CreateDealData,
  UpdateDealData,
} from "../../types";

interface DealDialogProps {
  open: boolean;
  deal?: Deal;
  companies: Company[];
  contacts: Contact[];
  defaultStage?: string;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateDealData | UpdateDealData) => Promise<void>;
}

export default function DealDialog({
  open,
  deal,
  companies,
  contacts,
  defaultStage,
  onOpenChange,
  onSubmit,
}: DealDialogProps) {
  const handleSubmit = async (data: CreateDealData | UpdateDealData) => {
    await onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{deal ? "Edit Deal" : "Add New Deal"}</DialogTitle>
          <DialogDescription>
            {deal
              ? "Update deal information and track progress."
              : "Create a new deal and add it to your pipeline."}
          </DialogDescription>
        </DialogHeader>

        <DealForm
          deal={deal}
          companies={companies}
          contacts={contacts}
          defaultStage={defaultStage}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
