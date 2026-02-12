import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { TemplateEditor } from "./TemplateEditor";
import type {
  EmailTemplate,
  CreateEmailTemplateData,
} from "../../types/email-template.types";

const templateSchema = z.object({
  name: z.string().min(1, "Template name is required").max(100),
  subject: z.string().min(1, "Subject is required").max(200),
  body: z.string().min(1, "Email body is required"),
  category: z.enum([
    "follow-up",
    "introduction",
    "proposal",
    "thank-you",
    "reminder",
    "newsletter",
    "other",
  ]),
  description: z.string().max(500).optional(),
});

type TemplateFormData = z.infer<typeof templateSchema>;

interface TemplateFormProps {
  template?: EmailTemplate;
  onSubmit: (data: CreateEmailTemplateData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const TEMPLATE_CATEGORIES = [
  { value: "follow-up", label: "Follow Up" },
  { value: "introduction", label: "Introduction" },
  { value: "proposal", label: "Proposal" },
  { value: "thank-you", label: "Thank You" },
  { value: "reminder", label: "Reminder" },
  { value: "newsletter", label: "Newsletter" },
  { value: "other", label: "Other" },
];

export const TemplateForm = ({
  template,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: TemplateFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<TemplateFormData>({
    resolver: zodResolver(templateSchema),
    defaultValues: template
      ? {
          name: template.name,
          subject: template.subject,
          body: template.body,
          category: template.category as any,
          description: template.description || "",
        }
      : {
          category: "other",
          body: "",
        },
  });

  const bodyValue = watch("body");
  const categoryValue = watch("category");

  const handleFormSubmit = async (data: TemplateFormData) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Template Name */}
      <div>
        <Label htmlFor="name">
          Template Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          {...register("name")}
          placeholder="e.g., Welcome Email, Follow-up Template"
          className="mt-1"
        />
        {errors.name && (
          <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <Label htmlFor="category">
          Category <span className="text-red-500">*</span>
        </Label>
        <Select
          value={categoryValue}
          onValueChange={(value) => setValue("category", value as any)}
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {TEMPLATE_CATEGORIES.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category && (
          <p className="text-sm text-red-600 mt-1">{errors.category.message}</p>
        )}
      </div>

      {/* Subject Line */}
      <div>
        <Label htmlFor="subject">
          Subject Line <span className="text-red-500">*</span>
        </Label>
        <Input
          id="subject"
          {...register("subject")}
          placeholder="e.g., Welcome to {{company.name}}!"
          className="mt-1"
        />
        <p className="text-xs text-gray-500 mt-1">
          You can use variables like {"{{contact.name}}"} in the subject
        </p>
        {errors.subject && (
          <p className="text-sm text-red-600 mt-1">{errors.subject.message}</p>
        )}
      </div>

      {/* Email Body */}
      <div>
        <Label htmlFor="body">
          Email Body <span className="text-red-500">*</span>
        </Label>
        <div className="mt-1">
          <TemplateEditor
            value={bodyValue || ""}
            onChange={(value) => setValue("body", value)}
          />
        </div>
        {errors.body && (
          <p className="text-sm text-red-600 mt-1">{errors.body.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Brief description of when to use this template"
          className="mt-1"
          rows={2}
        />
        {errors.description && (
          <p className="text-sm text-red-600 mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : template
              ? "Update Template"
              : "Create Template"}
        </Button>
      </div>
    </form>
  );
};
