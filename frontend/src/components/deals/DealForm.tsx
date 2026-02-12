import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import type {
  Deal,
  Company,
  Contact,
  CreateDealData,
  UpdateDealData,
} from "../../types";

const dealSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  companyId: z.string().min(1, "Company is required"),
  contactId: z.string().optional(),
  value: z.number().min(0, "Value must be positive"),
  stage: z.string().min(1, "Stage is required"),
  expectedCloseDate: z.string().optional(),
  probability: z.number().min(0).max(100).optional(),
  description: z.string().optional(),
});

type DealFormData = z.infer<typeof dealSchema>;

const PIPELINE_STAGES = [
  { id: "lead", name: "Lead" },
  { id: "qualified", name: "Qualified" },
  { id: "proposal", name: "Proposal" },
  { id: "negotiation", name: "Negotiation" },
  { id: "won", name: "Won" },
  { id: "lost", name: "Lost" },
];

interface DealFormProps {
  deal?: Deal;
  companies: Company[];
  contacts: Contact[];
  defaultStage?: string;
  onSubmit: (data: CreateDealData | UpdateDealData) => Promise<void>;
  onCancel: () => void;
}

export default function DealForm({
  deal,
  companies,
  contacts,
  defaultStage = "lead",
  onSubmit,
  onCancel,
}: DealFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<DealFormData>({
    resolver: zodResolver(dealSchema),
    defaultValues: {
      title: deal?.title || "",
      companyId: deal?.companyId || "",
      contactId: deal?.contactId || "",
      value: deal?.value || 0,
      stage: deal?.stage || defaultStage,
      expectedCloseDate: deal?.expectedCloseDate || "",
      probability: deal?.probability || 50,
      description: deal?.description || "",
    },
  });

  const selectedCompanyId = watch("companyId");

  // Filter contacts by selected company
  const filteredContacts = selectedCompanyId
    ? contacts.filter((contact) => contact.companyId === selectedCompanyId)
    : contacts;

  // Reset contact if company changes
  useEffect(() => {
    if (
      selectedCompanyId &&
      !filteredContacts.find((c) => c.id === watch("contactId"))
    ) {
      setValue("contactId", "");
    }
  }, [selectedCompanyId, filteredContacts, setValue, watch]);

  const handleFormSubmit = async (data: DealFormData) => {
    await onSubmit({
      ...data,
      contactId: data.contactId || undefined,
      expectedCloseDate: data.expectedCloseDate || undefined,
      probability: data.probability || undefined,
      description: data.description || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {/* Title */}
      <div>
        <Label htmlFor="title">
          Deal Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          {...register("title")}
          placeholder="Enterprise Software License"
          className={errors.title ? "border-destructive" : ""}
        />
        {errors.title && (
          <p className="text-sm text-destructive mt-1">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Company */}
      <div>
        <Label htmlFor="companyId">
          Company <span className="text-destructive">*</span>
        </Label>
        <Select
          value={watch("companyId")}
          onValueChange={(value) => setValue("companyId", value)}
        >
          <SelectTrigger
            className={errors.companyId ? "border-destructive" : ""}
          >
            <SelectValue placeholder="Select company" />
          </SelectTrigger>
          <SelectContent>
            {companies.map((company) => (
              <SelectItem key={company.id} value={company.id}>
                {company.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.companyId && (
          <p className="text-sm text-destructive mt-1">
            {errors.companyId.message}
          </p>
        )}
      </div>

      {/* Contact */}
      <div>
        <Label htmlFor="contactId">Contact</Label>
        <Select
          value={watch("contactId") || "none"}
          onValueChange={(value) =>
            setValue("contactId", value === "none" ? "" : value)
          }
          disabled={!selectedCompanyId}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select contact (optional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No contact</SelectItem>
            {filteredContacts.map((contact) => (
              <SelectItem key={contact.id} value={contact.id}>
                {contact.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!selectedCompanyId && (
          <p className="text-sm text-muted-foreground mt-1">
            Select a company first
          </p>
        )}
      </div>

      {/* Value and Stage */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="value">
            Deal Value <span className="text-destructive">*</span>
          </Label>
          <Input
            id="value"
            type="number"
            step="0.01"
            {...register("value", { valueAsNumber: true })}
            placeholder="50000"
            className={errors.value ? "border-destructive" : ""}
          />
          {errors.value && (
            <p className="text-sm text-destructive mt-1">
              {errors.value.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="stage">
            Stage <span className="text-destructive">*</span>
          </Label>
          <Select
            value={watch("stage")}
            onValueChange={(value) => setValue("stage", value)}
          >
            <SelectTrigger className={errors.stage ? "border-destructive" : ""}>
              <SelectValue placeholder="Select stage" />
            </SelectTrigger>
            <SelectContent>
              {PIPELINE_STAGES.map((stage) => (
                <SelectItem key={stage.id} value={stage.id}>
                  {stage.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.stage && (
            <p className="text-sm text-destructive mt-1">
              {errors.stage.message}
            </p>
          )}
        </div>
      </div>

      {/* Close Date and Probability */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="expectedCloseDate">Expected Close Date</Label>
          <Input
            id="expectedCloseDate"
            type="date"
            {...register("expectedCloseDate")}
          />
        </div>

        <div>
          <Label htmlFor="probability">Probability (%)</Label>
          <Input
            id="probability"
            type="number"
            min="0"
            max="100"
            {...register("probability", { valueAsNumber: true })}
            placeholder="50"
            className={errors.probability ? "border-destructive" : ""}
          />
          {errors.probability && (
            <p className="text-sm text-destructive mt-1">
              {errors.probability.message}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Deal details and notes..."
          rows={3}
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : deal ? "Update Deal" : "Create Deal"}
        </Button>
      </div>
    </form>
  );
}
