import { X } from "lucide-react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import type { Company, Contact } from "../../types";

interface DealFiltersProps {
  companies: Company[];
  contacts: Contact[];
  filters: {
    companyId?: string;
    contactId?: string;
  };
  onFilterChange: (filters: { companyId?: string; contactId?: string }) => void;
}

export default function DealFilters({
  companies,
  contacts,
  filters,
  onFilterChange,
}: DealFiltersProps) {
  const hasActiveFilters = filters.companyId || filters.contactId;

  const handleReset = () => {
    onFilterChange({});
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Company Filter */}
      <div className="w-48">
        <Select
          value={filters.companyId || "all"}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              companyId: value === "all" ? undefined : value,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All Companies" />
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
      </div>

      {/* Contact Filter */}
      <div className="w-48">
        <Select
          value={filters.contactId || "all"}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              contactId: value === "all" ? undefined : value,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All Contacts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Contacts</SelectItem>
            {contacts.map((contact) => (
              <SelectItem key={contact.id} value={contact.id}>
                {contact.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={handleReset}>
          <X className="h-4 w-4 mr-1" />
          Reset Filters
        </Button>
      )}
    </div>
  );
}
