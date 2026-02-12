import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CompanyForm from "./CompanyForm";
import { Company, CreateCompanyData } from "@/types/company.types";

interface CompanyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company?: Company;
  onSubmit: (data: CreateCompanyData) => Promise<void>;
  loading?: boolean;
}

const CompanyDialog: React.FC<CompanyDialogProps> = ({
  open,
  onOpenChange,
  company,
  onSubmit,
  loading,
}) => {
  const handleSubmit = async (data: CreateCompanyData) => {
    await onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {company ? "Edit Company" : "Add New Company"}
          </DialogTitle>
        </DialogHeader>
        <CompanyForm
          company={company}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          loading={loading}
        />
      </DialogContent>
    </Dialog>
  );
};

export default CompanyDialog;
