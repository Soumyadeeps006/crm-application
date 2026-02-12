import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { TemplateForm } from "./TemplateForm";
import type {
  EmailTemplate,
  CreateEmailTemplateData,
} from "../../types/email-template.types";

interface TemplateDialogProps {
  open: boolean;
  onClose: () => void;
  template?: EmailTemplate;
  onSubmit: (data: CreateEmailTemplateData) => Promise<void>;
  isSubmitting?: boolean;
}

export const TemplateDialog = ({
  open,
  onClose,
  template,
  onSubmit,
  isSubmitting,
}: TemplateDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {template ? "Edit Email Template" : "Create New Email Template"}
          </DialogTitle>
        </DialogHeader>
        <TemplateForm
          template={template}
          onSubmit={onSubmit}
          onCancel={onClose}
          isSubmitting={isSubmitting}
        />
      </DialogContent>
    </Dialog>
  );
};
