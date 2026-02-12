import { Grid, List } from "lucide-react";
import { Button } from "../ui/button";
import { TemplateCard } from "./TemplateCard";
import { EmptyState } from "../shared/EmptyState";
import type { EmailTemplate } from "../../types/email-template.types";

interface TemplateListProps {
  templates: EmailTemplate[];
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  onEdit: (template: EmailTemplate) => void;
  onDelete: (template: EmailTemplate) => void;
  onDuplicate: (template: EmailTemplate) => void;
  onSend: (template: EmailTemplate) => void;
}

export const TemplateList = ({
  templates,
  viewMode,
  onViewModeChange,
  onEdit,
  onDelete,
  onDuplicate,
  onSend,
}: TemplateListProps) => {
  if (templates.length === 0) {
    return (
      <EmptyState
        title="No templates found"
        description="Create your first email template to get started"
        icon={List}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* View Toggle */}
      <div className="flex justify-end">
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Templates Grid/List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onEdit={onEdit}
            onDelete={onDelete}
            onDuplicate={onDuplicate}
            onSend={onSend}
          />
        ))}
      </div>
    </div>
  );
};
