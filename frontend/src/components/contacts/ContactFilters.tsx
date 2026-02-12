import React from "react";
import SearchInput from "@/components/shared/SearchInput";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface ContactFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  companyId?: string;
  onCompanyChange?: (value: string) => void;
  companies?: Array<{ id: string; name: string }>;
  onReset: () => void;
}

const ContactFilters: React.FC<ContactFiltersProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  companyId,
  onCompanyChange,
  companies = [],
  onReset,
}) => {
  const hasActiveFilters = search || status !== "all" || companyId;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 gap-4">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search by name or email..."
          className="max-w-sm"
        />

        <Select value={status} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="lead">Lead</SelectItem>
          </SelectContent>
        </Select>

        {onCompanyChange && (
          <Select value={companyId || "all"} onValueChange={onCompanyChange}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="All companies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Companies</SelectItem>
              {companies.map((company) => (
                <SelectItem key={company.id} value={company.id}>
                  {company.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" onClick={onReset} className="gap-2">
          <X className="h-4 w-4" />
          Reset Filters
        </Button>
      )}
    </div>
  );
};

export default ContactFilters;
