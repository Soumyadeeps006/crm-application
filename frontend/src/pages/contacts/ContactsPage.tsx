import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ContactList from "@/components/contacts/ContactList";
import ContactFilters from "@/components/contacts/ContactFilters";
import ContactDialog from "@/components/contacts/ContactDialog";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Download } from "lucide-react";
import contactService from "@/services/contact.service";
import companyService from "@/services/company.service";
import { Contact, CreateContactData } from "@/types/contact.types";
import { PaginationConfig } from "@/components/shared/DataTable";

const ContactsPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // State
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [companies, setCompanies] = useState<
    Array<{ id: string; name: string }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [companyId, setCompanyId] = useState<string>("");

  // Pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [total, setTotal] = useState(0);

  // Sorting
  const [sortBy, setSortBy] = useState<string>("firstName");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Dialogs
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState<Contact | undefined>();
  const [contactToDelete, setContactToDelete] = useState<Contact | undefined>();
  const [submitting, setSubmitting] = useState(false);

  // Fetch contacts
  const fetchContacts = async () => {
    try {
      setLoading(true);
      const params: any = {
        page,
        limit,
        sortBy,
        sortOrder,
      };

      if (search) params.search = search;
      if (status !== "all") params.status = status;
      if (companyId && companyId !== "all") params.companyId = companyId;

      const response = await contactService.getAll(params);
      setContacts(response.data);
      setTotal(response.total);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to fetch contacts",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch companies for filter
  const fetchCompanies = async () => {
    try {
      const response = await companyService.getAll({ limit: 1000 });
      setCompanies(response.data.map((c) => ({ id: c.id, name: c.name })));
    } catch (error) {
      console.error("Failed to fetch companies:", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [page, limit, search, status, companyId, sortBy, sortOrder]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Handle create/update
  const handleSubmit = async (data: CreateContactData) => {
    try {
      setSubmitting(true);
      if (currentContact) {
        await contactService.update(currentContact.id, data);
        toast({
          title: "Success",
          description: "Contact updated successfully",
        });
      } else {
        await contactService.create(data);
        toast({
          title: "Success",
          description: "Contact created successfully",
        });
      }
      fetchContacts();
      setDialogOpen(false);
      setCurrentContact(undefined);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to save contact",
        variant: "destructive",
      });
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!contactToDelete) return;

    try {
      setSubmitting(true);
      await contactService.delete(contactToDelete.id);
      toast({
        title: "Success",
        description: "Contact deleted successfully",
      });
      fetchContacts();
      setDeleteDialogOpen(false);
      setContactToDelete(undefined);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to delete contact",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Handle bulk delete
  const handleBulkDelete = async () => {
    try {
      setSubmitting(true);
      await contactService.bulkDelete(selectedContacts);
      toast({
        title: "Success",
        description: `${selectedContacts.length} contacts deleted successfully`,
      });
      setSelectedContacts([]);
      fetchContacts();
      setBulkDeleteDialogOpen(false);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to delete contacts",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Handle export
  const handleExport = async (format: "csv" | "excel") => {
    try {
      const blob = await contactService.export(format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `contacts.${format === "csv" ? "csv" : "xlsx"}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({
        title: "Success",
        description: "Contacts exported successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to export contacts",
        variant: "destructive",
      });
    }
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearch("");
    setStatus("all");
    setCompanyId("");
    setPage(1);
  };

  const pagination: PaginationConfig = {
    page,
    limit,
    total,
    onPageChange: setPage,
    onLimitChange: setLimit,
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Contacts</h1>
          <p className="text-muted-foreground">
            Manage your contact relationships
          </p>
        </div>
        <div className="flex gap-2">
          {selectedContacts.length > 0 && (
            <Button
              variant="destructive"
              onClick={() => setBulkDeleteDialogOpen(true)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete ({selectedContacts.length})
            </Button>
          )}
          <Button variant="outline" onClick={() => handleExport("csv")}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Contact
          </Button>
        </div>
      </div>

      {/* Filters */}
      <ContactFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        companyId={companyId}
        onCompanyChange={setCompanyId}
        companies={companies}
        onReset={handleResetFilters}
      />

      {/* Table */}
      <ContactList
        contacts={contacts}
        loading={loading}
        pagination={pagination}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={(column, order) => {
          setSortBy(column);
          setSortOrder(order);
        }}
        selectedContacts={selectedContacts}
        onSelectionChange={setSelectedContacts}
        onView={(contact) => navigate(`/contacts/${contact.id}`)}
        onEdit={(contact) => {
          setCurrentContact(contact);
          setDialogOpen(true);
        }}
        onDelete={(contact) => {
          setContactToDelete(contact);
          setDeleteDialogOpen(true);
        }}
        onEmail={(contact) => {
          window.location.href = `mailto:${contact.email}`;
        }}
        onCall={(contact) => {
          if (contact.phone) {
            window.location.href = `tel:${contact.phone}`;
          }
        }}
      />

      {/* Create/Edit Dialog */}
      <ContactDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setCurrentContact(undefined);
        }}
        contact={currentContact}
        companies={companies}
        onSubmit={handleSubmit}
        loading={submitting}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
        title="Delete Contact"
        description={`Are you sure you want to delete ${contactToDelete?.firstName} ${contactToDelete?.lastName}? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
        loading={submitting}
      />

      {/* Bulk Delete Confirmation */}
      <ConfirmDialog
        open={bulkDeleteDialogOpen}
        onOpenChange={setBulkDeleteDialogOpen}
        onConfirm={handleBulkDelete}
        title="Delete Multiple Contacts"
        description={`Are you sure you want to delete ${selectedContacts.length} contacts? This action cannot be undone.`}
        confirmText="Delete All"
        variant="destructive"
        loading={submitting}
      />
    </div>
  );
};

export default ContactsPage;
