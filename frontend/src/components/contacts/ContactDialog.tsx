import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ContactForm from "./ContactForm";
import { Contact, CreateContactData } from "@/types/contact.types";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contact?: Contact;
  companies?: Array<{ id: string; name: string }>;
  onSubmit: (data: CreateContactData) => Promise<void>;
  loading?: boolean;
}

const ContactDialog: React.FC<ContactDialogProps> = ({
  open,
  onOpenChange,
  contact,
  companies,
  onSubmit,
  loading,
}) => {
  const handleSubmit = async (data: CreateContactData) => {
    await onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {contact ? "Edit Contact" : "Add New Contact"}
          </DialogTitle>
        </DialogHeader>
        <ContactForm
          contact={contact}
          companies={companies}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          loading={loading}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;
