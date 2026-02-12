import { useState, useEffect } from "react";
import { Plus, Search, Mail } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { TemplateList } from "../../components/email-templates/TemplateList";
import { TemplateDialog } from "../../components/email-templates/TemplateDialog";
import { SendEmailDialog } from "../../components/email-templates/SendEmailDialog";
import { ConfirmDialog } from "../../components/shared/ConfirmDialog";
import { Loading } from "../../components/shared/Loading";
import { ErrorMessage } from "../../components/shared/ErrorMessage";
import { useToast } from "../../hooks/use-toast";
import { emailTemplateService } from "../../services/email-template.service";
import type {
  EmailTemplate,
  CreateEmailTemplateData,
} from "../../types/email-template.types";

const TEMPLATE_CATEGORIES = [
  { value: "all", label: "All Categories" },
  { value: "follow-up", label: "Follow Up" },
  { value: "introduction", label: "Introduction" },
  { value: "proposal", label: "Proposal" },
  { value: "thank-you", label: "Thank You" },
  { value: "reminder", label: "Reminder" },
  { value: "newsletter", label: "Newsletter" },
  { value: "other", label: "Other" },
];

export const EmailTemplatesPage = () => {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [filteredTemplates, setFilteredTemplates] = useState<EmailTemplate[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Dialog states
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [showSendDialog, setShowSendDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<EmailTemplate | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    fetchTemplates();
  }, []);

  useEffect(() => {
    filterTemplates();
  }, [templates, searchQuery, categoryFilter]);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await emailTemplateService.getAll({
        page: 1,
        limit: 100,
      });
      setTemplates(response.data);
    } catch (err) {
      setError("Failed to load email templates");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterTemplates = () => {
    let filtered = [...templates];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (template) =>
          template.name.toLowerCase().includes(query) ||
          template.subject.toLowerCase().includes(query) ||
          template.body.toLowerCase().includes(query),
      );
    }

    // Filter by category
    if (categoryFilter !== "all") {
      filtered = filtered.filter(
        (template) => template.category === categoryFilter,
      );
    }

    setFilteredTemplates(filtered);
  };

  const handleCreateTemplate = () => {
    setSelectedTemplate(null);
    setShowTemplateDialog(true);
  };

  const handleEditTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setShowTemplateDialog(true);
  };

  const handleDeleteTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setShowDeleteDialog(true);
  };

  const handleSendEmail = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setShowSendDialog(true);
  };

  const handleDuplicateTemplate = async (template: EmailTemplate) => {
    try {
      const duplicated = await emailTemplateService.duplicate(template.id);
      setTemplates([duplicated, ...templates]);
      toast({
        title: "Template duplicated",
        description: `"${template.name}" has been duplicated successfully.`,
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to duplicate template. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSubmitTemplate = async (data: CreateEmailTemplateData) => {
    try {
      setIsSubmitting(true);

      if (selectedTemplate) {
        // Update existing template
        const updated = await emailTemplateService.update(
          selectedTemplate.id,
          data,
        );
        setTemplates(templates.map((t) => (t.id === updated.id ? updated : t)));
        toast({
          title: "Template updated",
          description: `"${data.name}" has been updated successfully.`,
        });
      } else {
        // Create new template
        const created = await emailTemplateService.create(data);
        setTemplates([created, ...templates]);
        toast({
          title: "Template created",
          description: `"${data.name}" has been created successfully.`,
        });
      }

      setShowTemplateDialog(false);
      setSelectedTemplate(null);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to save template. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!selectedTemplate) return;

    try {
      await emailTemplateService.delete(selectedTemplate.id);
      setTemplates(templates.filter((t) => t.id !== selectedTemplate.id));
      toast({
        title: "Template deleted",
        description: `"${selectedTemplate.name}" has been deleted successfully.`,
      });
      setShowDeleteDialog(false);
      setSelectedTemplate(null);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to delete template. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSendEmailSubmit = async (
    templateId: string,
    recipients: string[],
    variables: Record<string, any>,
  ) => {
    try {
      await emailTemplateService.sendEmail(templateId, recipients, variables);
      toast({
        title: "Email sent",
        description: `Email sent to ${recipients.length} recipient${recipients.length !== 1 ? "s" : ""} successfully.`,
      });
      setShowSendDialog(false);
      setSelectedTemplate(null);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to send email. Please try again.",
        variant: "destructive",
      });
      throw err; // Re-throw to let SendEmailDialog handle it
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Mail className="h-8 w-8 text-blue-600" />
            Email Templates
          </h1>
          <p className="text-gray-600 mt-1">
            Manage and use your email templates for faster communication
          </p>
        </div>
        <Button onClick={handleCreateTemplate}>
          <Plus className="h-4 w-4 mr-2" />
          Add Template
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates by name, subject, or content..."
              className="pl-10"
            />
          </div>
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {TEMPLATE_CATEGORIES.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredTemplates.length} of {templates.length} template
        {templates.length !== 1 ? "s" : ""}
      </div>

      {/* Template List */}
      <TemplateList
        templates={filteredTemplates}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onEdit={handleEditTemplate}
        onDelete={handleDeleteTemplate}
        onDuplicate={handleDuplicateTemplate}
        onSend={handleSendEmail}
      />

      {/* Template Dialog */}
      <TemplateDialog
        open={showTemplateDialog}
        onClose={() => {
          setShowTemplateDialog(false);
          setSelectedTemplate(null);
        }}
        template={selectedTemplate || undefined}
        onSubmit={handleSubmitTemplate}
        isSubmitting={isSubmitting}
      />

      {/* Send Email Dialog */}
      <SendEmailDialog
        open={showSendDialog}
        onClose={() => {
          setShowSendDialog(false);
          setSelectedTemplate(null);
        }}
        template={selectedTemplate}
        onSend={handleSendEmailSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false);
          setSelectedTemplate(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Template"
        description={`Are you sure you want to delete "${selectedTemplate?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
};
