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

interface CompanyFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  industry: string;
  onIndustryChange: (value: string) => void;
  country?: string;
  onCountryChange?: (value: string) => void;
  onReset: () => void;
}

const INDUSTRIES = [
  "Technology",
  "Finance",
  "Healthcare",
  "Retail",
  "Manufacturing",
  "Education",
  "Real Estate",
  "Consulting",
  "Marketing",
  "Other",
];

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "China",
  "Japan",
  "Brazil",
];

const CompanyFilters: React.FC<CompanyFiltersProps> = ({
  search,
  onSearchChange,
  industry,
  onIndustryChange,
  country,
  onCountryChange,
  onReset,
}) => {
  const hasActiveFilters = search || industry !== "all" || country !== "all";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 gap-4">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search by name or website..."
          className="max-w-sm"
        />

        <Select value={industry} onValueChange={onIndustryChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All industries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Industries</SelectItem>
            {INDUSTRIES.map((ind) => (
              <SelectItem key={ind} value={ind.toLowerCase()}>
                {ind}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {onCountryChange && (
          <Select value={country || "all"} onValueChange={onCountryChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All countries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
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

export default CompanyFilters;
