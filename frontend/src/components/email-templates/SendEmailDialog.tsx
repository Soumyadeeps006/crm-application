import { useState, useEffect } from "react";
import { Send, Users, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { TemplatePreview } from "./TemplatePreview";
import { contactService } from "../../services/contact.service";
import type { EmailTemplate } from "../../types/email-template.types";
import type { Contact } from "../../types/contact.types";

interface SendEmailDialogProps {
  open: boolean;
  onClose: () => void;
  template: EmailTemplate | null;
  onSend: (
    templateId: string,
    recipients: string[],
    variables: Record<string, any>,
  ) => Promise<void>;
}

export const SendEmailDialog = ({
  open,
  onClose,
  template,
  onSend,
}: SendEmailDialogProps) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [manualEmails, setManualEmails] = useState<string>("");
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) {
      fetchContacts();
    }
  }, [open]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await contactService.getAll({ page: 1, limit: 100 });
      setContacts(response.data);
    } catch (error) {
      console.error("Failed to fetch contacts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleContactToggle = (contactId: string) => {
    setSelectedContacts((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId],
    );
  };

  const handleSend = async () => {
    if (!template) return;

    try {
      setSending(true);

      // Get email addresses from selected contacts
      const contactEmails = contacts
        .filter((c) => selectedContacts.includes(c.id))
        .map((c) => c.email);

      // Parse manual emails
      const manualEmailsList = manualEmails
        .split(",")
        .map((e) => e.trim())
        .filter((e) => e && e.includes("@"));

      // Combine all recipients
      const allRecipients = [...contactEmails, ...manualEmailsList];

      if (allRecipients.length === 0) {
        alert("Please select at least one recipient");
        return;
      }

      await onSend(template.id, allRecipients, variables);

      // Reset and close
      setSelectedContacts([]);
      setManualEmails("");
      setVariables({});
      onClose();
    } catch (error) {
      console.error("Failed to send email:", error);
      alert("Failed to send email. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (!template) return null;

  const totalRecipients =
    selectedContacts.length +
    (manualEmails.split(",").filter((e) => e.trim()).length || 0);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5 text-blue-600" />
            Send Email: {template.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Recipients Section */}
          <div>
            <Label className="text-base font-semibold">Recipients</Label>

            {/* Select from Contacts */}
            <div className="mt-3">
              <Label className="text-sm">Select from Contacts</Label>
              <div className="mt-2 max-h-48 overflow-y-auto border rounded-md p-2 space-y-1">
                {loading ? (
                  <p className="text-sm text-gray-500 p-2">
                    Loading contacts...
                  </p>
                ) : contacts.length === 0 ? (
                  <p className="text-sm text-gray-500 p-2">
                    No contacts available
                  </p>
                ) : (
                  contacts.map((contact) => (
                    <label
                      key={contact.id}
                      className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedContacts.includes(contact.id)}
                        onChange={() => handleContactToggle(contact.id)}
                        className="rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{contact.name}</p>
                        <p className="text-xs text-gray-500">{contact.email}</p>
                      </div>
                    </label>
                  ))
                )}
              </div>
            </div>

            {/* Manual Email Entry */}
            <div className="mt-3">
              <Label className="text-sm">
                Or enter email addresses (comma-separated)
              </Label>
              <Input
                value={manualEmails}
                onChange={(e) => setManualEmails(e.target.value)}
                placeholder="email1@example.com, email2@example.com"
                className="mt-1"
              />
            </div>

            {/* Recipients Count */}
            <div className="mt-2 flex items-center gap-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">
                {totalRecipients} recipient{totalRecipients !== 1 ? "s" : ""}{" "}
                selected
              </span>
            </div>
          </div>

          {/* Variable Values (Optional) */}
          <div>
            <Label className="text-base font-semibold">
              Custom Variable Values (Optional)
            </Label>
            <p className="text-sm text-gray-500 mt-1">
              Override default values for template variables
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm">Company Name</Label>
                <Input
                  value={variables["{{company.name}}"] || ""}
                  onChange={(e) =>
                    setVariables({
                      ...variables,
                      "{{company.name}}": e.target.value,
                    })
                  }
                  placeholder="e.g., Acme Corporation"
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-sm">Deal Title</Label>
                <Input
                  value={variables["{{deal.title}}"] || ""}
                  onChange={(e) =>
                    setVariables({
                      ...variables,
                      "{{deal.title}}": e.target.value,
                    })
                  }
                  placeholder="e.g., Q4 Software License"
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div>
            <TemplatePreview template={template} variables={variables} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={sending}>
            Cancel
          </Button>
          <Button
            onClick={handleSend}
            disabled={sending || totalRecipients === 0}
          >
            <Send className="h-4 w-4 mr-2" />
            {sending
              ? "Sending..."
              : `Send to ${totalRecipients} recipient${totalRecipients !== 1 ? "s" : ""}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
