import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CompanyList from "@/components/companies/CompanyList";
import CompanyFilters from "@/components/companies/CompanyFilters";
import CompanyDialog from "@/components/companies/CompanyDialog";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2 } from "lucide-react";
import companyService from "@/services/company.service";
import { Company, CreateCompanyData } from "@/types/company.types";
import { PaginationConfig } from "@/components/shared/DataTable";

const CompaniesPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // State
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);

  // Filters
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("all");
  const [country, setCountry] = useState("all");

  // Pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [total, setTotal] = useState(0);

  // Sorting
  const [sortBy, setSortBy] = useState<string>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Dialogs
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false);
  const [currentCompany, setCurrentCompany] = useState<Company | undefined>();
  const [companyToDelete, setCompanyToDelete] = useState<Company | undefined>();
  const [submitting, setSubmitting] = useState(false);

  // Fetch companies
  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const params: any = {
        page,
        limit,
        sortBy,
        sortOrder,
      };

      if (search) params.search = search;
      if (industry !== "all") params.industry = industry;
      if (country !== "all") params.country = country;

      const response = await companyService.getAll(params);
      setCompanies(response.data);
      setTotal(response.total);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to fetch companies",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [page, limit, search, industry, country, sortBy, sortOrder]);

  // Handle create/update
  const handleSubmit = async (data: CreateCompanyData) => {
    try {
      setSubmitting(true);
      if (currentCompany) {
        await companyService.update(currentCompany.id, data);
        toast({
          title: "Success",
          description: "Company updated successfully",
        });
      } else {
        await companyService.create(data);
        toast({
          title: "Success",
          description: "Company created successfully",
        });
      }
      fetchCompanies();
      setDialogOpen(false);
      setCurrentCompany(undefined);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to save company",
        variant: "destructive",
      });
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!companyToDelete) return;

    try {
      setSubmitting(true);
      await companyService.delete(companyToDelete.id);
      toast({
        title: "Success",
        description: "Company deleted successfully",
      });
      fetchCompanies();
      setDeleteDialogOpen(false);
      setCompanyToDelete(undefined);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to delete company",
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
      await companyService.bulkDelete(selectedCompanies);
      toast({
        title: "Success",
        description: `${selectedCompanies.length} companies deleted successfully`,
      });
      setSelectedCompanies([]);
      fetchCompanies();
      setBulkDeleteDialogOpen(false);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to delete companies",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearch("");
    setIndustry("all");
    setCountry("all");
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
          <h1 className="text-3xl font-bold">Companies</h1>
          <p className="text-muted-foreground">Manage your company accounts</p>
        </div>
        <div className="flex gap-2">
          {selectedCompanies.length > 0 && (
            <Button
              variant="destructive"
              onClick={() => setBulkDeleteDialogOpen(true)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete ({selectedCompanies.length})
            </Button>
          )}
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Company
          </Button>
        </div>
      </div>

      {/* Filters */}
      <CompanyFilters
        search={search}
        onSearchChange={setSearch}
        industry={industry}
        onIndustryChange={setIndustry}
        country={country}
        onCountryChange={setCountry}
        onReset={handleResetFilters}
      />

      {/* Table */}
      <CompanyList
        companies={companies}
        loading={loading}
        pagination={pagination}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={(column, order) => {
          setSortBy(column);
          setSortOrder(order);
        }}
        selectedCompanies={selectedCompanies}
        onSelectionChange={setSelectedCompanies}
        onView={(company) => navigate(`/companies/${company.id}`)}
        onEdit={(company) => {
          setCurrentCompany(company);
          setDialogOpen(true);
        }}
        onDelete={(company) => {
          setCompanyToDelete(company);
          setDeleteDialogOpen(true);
        }}
      />

      {/* Create/Edit Dialog */}
      <CompanyDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setCurrentCompany(undefined);
        }}
        company={currentCompany}
        onSubmit={handleSubmit}
        loading={submitting}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
        title="Delete Company"
        description={`Are you sure you want to delete ${companyToDelete?.name}? This will also affect all related contacts and deals. This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
        loading={submitting}
      />

      {/* Bulk Delete Confirmation */}
      <ConfirmDialog
        open={bulkDeleteDialogOpen}
        onOpenChange={setBulkDeleteDialogOpen}
        onConfirm={handleBulkDelete}
        title="Delete Multiple Companies"
        description={`Are you sure you want to delete ${selectedCompanies.length} companies? This will also affect all related contacts and deals. This action cannot be undone.`}
        confirmText="Delete All"
        variant="destructive"
        loading={submitting}
      />
    </div>
  );
};

export default CompaniesPage;
