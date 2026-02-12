import { Mail, MoreVertical, Edit, Trash2, Copy, Send } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Badge } from "../ui/badge";
import type { EmailTemplate } from "../../types/email-template.types";

interface TemplateCardProps {
  template: EmailTemplate;
  onEdit: (template: EmailTemplate) => void;
  onDelete: (template: EmailTemplate) => void;
  onDuplicate: (template: EmailTemplate) => void;
  onSend: (template: EmailTemplate) => void;
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    "follow-up": "bg-blue-100 text-blue-800",
    introduction: "bg-green-100 text-green-800",
    proposal: "bg-purple-100 text-purple-800",
    "thank-you": "bg-pink-100 text-pink-800",
    reminder: "bg-orange-100 text-orange-800",
    newsletter: "bg-indigo-100 text-indigo-800",
    other: "bg-gray-100 text-gray-800",
  };
  return colors[category] || colors.other;
};

export const TemplateCard = ({
  template,
  onEdit,
  onDelete,
  onDuplicate,
  onSend,
}: TemplateCardProps) => {
  // Extract preview text (first 100 chars of body without HTML tags)
  const getPreviewText = (html: string) => {
    const text = html.replace(/<[^>]*>/g, "").trim();
    return text.length > 100 ? `${text.substring(0, 100)}...` : text;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Mail className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 line-clamp-1">
                {template.name}
              </h3>
              <Badge className={`mt-1 ${getCategoryColor(template.category)}`}>
                {template.category}
              </Badge>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(template)}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSend(template)}>
                <Send className="h-4 w-4 mr-2" />
                Send Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDuplicate(template)}>
                <Copy className="h-4 w-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete(template)}
                className="text-red-600"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Subject */}
        <div className="mb-3">
          <p className="text-sm font-medium text-gray-700">Subject:</p>
          <p className="text-sm text-gray-600 line-clamp-1">
            {template.subject}
          </p>
        </div>

        {/* Preview */}
        <div className="mb-4">
          <p className="text-sm text-gray-500 line-clamp-3">
            {getPreviewText(template.body)}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t">
          <span>
            Updated {new Date(template.updatedAt).toLocaleDateString()}
          </span>
          {template.description && (
            <span
              className="line-clamp-1 max-w-[150px]"
              title={template.description}
            >
              {template.description}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
