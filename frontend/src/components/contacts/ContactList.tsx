import React from "react";
import DataTable, { Column } from "@/components/shared/DataTable";
import { Contact } from "@/types/contact.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Edit, Trash2, Mail, Phone, Eye } from "lucide-react";
import { PaginationConfig } from "@/components/shared/DataTable";

interface ContactListProps {
  contacts: Contact[];
  loading?: boolean;
  pagination?: PaginationConfig;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (column: string, order: "asc" | "desc") => void;
  selectedContacts?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onView?: (contact: Contact) => void;
  onEdit?: (contact: Contact) => void;
  onDelete?: (contact: Contact) => void;
  onEmail?: (contact: Contact) => void;
  onCall?: (contact: Contact) => void;
}

const getStatusBadge = (status: string) => {
  const variants: Record<
    string,
    "default" | "secondary" | "success" | "warning"
  > = {
    active: "success",
    inactive: "secondary",
    lead: "warning",
  };

  return (
    <Badge variant={variants[status] || "default"}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};

const ContactList: React.FC<ContactListProps> = ({
  contacts,
  loading,
  pagination,
  sortBy,
  sortOrder,
  onSort,
  selectedContacts,
  onSelectionChange,
  onView,
  onEdit,
  onDelete,
  onEmail,
  onCall,
}) => {
  const columns: Column<Contact>[] = [
    {
      header: "Name",
      accessor: "firstName",
      sortable: true,
      render: (_, contact) => (
        <div className="font-medium">
          {contact.firstName} {contact.lastName}
        </div>
      ),
    },
    {
      header: "Email",
      accessor: "email",
      sortable: true,
      render: (email) => (
        <a
          href={`mailto:${email}`}
          className="text-blue-600 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {email}
        </a>
      ),
    },
    {
      header: "Phone",
      accessor: "phone",
      render: (phone) => phone || "-",
    },
    {
      header: "Company",
      accessor: "company",
      sortable: true,
      render: (company) => (
        <div className="text-sm">
          {company ? (
            <span className="font-medium">{company.name}</span>
          ) : (
            <span className="text-muted-foreground">-</span>
          )}
        </div>
      ),
    },
    {
      header: "Position",
      accessor: "position",
      render: (position) => (
        <span className="text-sm text-muted-foreground">{position || "-"}</span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (status) => getStatusBadge(status),
    },
    {
      header: "Actions",
      accessor: "id",
      render: (_, contact) => (
        <div onClick={(e) => e.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {onView && (
                <DropdownMenuItem onClick={() => onView(contact)}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem onClick={() => onEdit(contact)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
              )}
              {onEmail && (
                <DropdownMenuItem onClick={() => onEmail(contact)}>
                  <Mail className="mr-2 h-4 w-4" />
                  Send Email
                </DropdownMenuItem>
              )}
              {onCall && contact.phone && (
                <DropdownMenuItem onClick={() => onCall(contact)}>
                  <Phone className="mr-2 h-4 w-4" />
                  Call
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem
                  onClick={() => onDelete(contact)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      data={contacts}
      columns={columns}
      loading={loading}
      pagination={pagination}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSort={onSort}
      selectedRows={selectedContacts}
      onSelectionChange={onSelectionChange}
      onRowClick={onView}
      idAccessor="id"
      emptyMessage="No contacts found"
      emptyDescription="Get started by adding your first contact"
    />
  );
};

export default ContactList;
