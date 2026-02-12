import React from "react";
import DataTable, { Column } from "@/components/shared/DataTable";
import { Company } from "@/types/company.types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Edit,
  Trash2,
  ExternalLink,
  Eye,
  Users,
  DollarSign,
} from "lucide-react";
import { PaginationConfig } from "@/components/shared/DataTable";

interface CompanyListProps {
  companies: Company[];
  loading?: boolean;
  pagination?: PaginationConfig;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (column: string, order: "asc" | "desc") => void;
  selectedCompanies?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onView?: (company: Company) => void;
  onEdit?: (company: Company) => void;
  onDelete?: (company: Company) => void;
}

const CompanyList: React.FC<CompanyListProps> = ({
  companies,
  loading,
  pagination,
  sortBy,
  sortOrder,
  onSort,
  selectedCompanies,
  onSelectionChange,
  onView,
  onEdit,
  onDelete,
}) => {
  const columns: Column<Company>[] = [
    {
      header: "Company Name",
      accessor: "name",
      sortable: true,
      render: (name) => <div className="font-medium">{name}</div>,
    },
    {
      header: "Industry",
      accessor: "industry",
      sortable: true,
      render: (industry) => (
        <span className="text-sm text-muted-foreground">{industry || "-"}</span>
      ),
    },
    {
      header: "Website",
      accessor: "website",
      render: (website) =>
        website ? (
          <a
            href={website.startsWith("http") ? website : `https://${website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline inline-flex items-center gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="max-w-[200px] truncate">{website}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <span className="text-muted-foreground">-</span>
        ),
    },
    {
      header: "Location",
      accessor: "city",
      render: (_, company) => (
        <div className="text-sm">
          {company.city && company.country
            ? `${company.city}, ${company.country}`
            : company.city || company.country || "-"}
        </div>
      ),
    },
    {
      header: "Contacts",
      accessor: "id",
      render: (_, company) => (
        <div className="flex items-center gap-1 text-sm">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span>{company._count?.contacts || 0}</span>
        </div>
      ),
    },
    {
      header: "Deals",
      accessor: "id",
      render: (_, company) => (
        <div className="flex items-center gap-1 text-sm">
          <DollarSign className="h-4 w-4 text-muted-foreground" />
          <span>{company._count?.deals || 0}</span>
        </div>
      ),
    },
    {
      header: "Actions",
      accessor: "id",
      render: (_, company) => (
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
                <DropdownMenuItem onClick={() => onView(company)}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem onClick={() => onEdit(company)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
              )}
              {company.website && (
                <DropdownMenuItem
                  onClick={() => {
                    const url = company.website!.startsWith("http")
                      ? company.website
                      : `https://${company.website}`;
                    window.open(url, "_blank");
                  }}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Visit Website
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem
                  onClick={() => onDelete(company)}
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
      data={companies}
      columns={columns}
      loading={loading}
      pagination={pagination}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSort={onSort}
      selectedRows={selectedCompanies}
      onSelectionChange={onSelectionChange}
      onRowClick={onView}
      idAccessor="id"
      emptyMessage="No companies found"
      emptyDescription="Get started by adding your first company"
    />
  );
};

export default CompanyList;
