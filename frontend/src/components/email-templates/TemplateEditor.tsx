import { useState } from "react";
import { Code, Eye, Type } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface TemplateEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const AVAILABLE_VARIABLES = [
  { key: "{{contact.name}}", description: "Contact full name" },
  { key: "{{contact.firstName}}", description: "Contact first name" },
  { key: "{{contact.lastName}}", description: "Contact last name" },
  { key: "{{contact.email}}", description: "Contact email" },
  { key: "{{contact.phone}}", description: "Contact phone" },
  { key: "{{company.name}}", description: "Company name" },
  { key: "{{deal.title}}", description: "Deal title" },
  { key: "{{deal.value}}", description: "Deal value" },
  { key: "{{deal.stage}}", description: "Deal stage" },
  { key: "{{user.name}}", description: "Your name" },
  { key: "{{user.email}}", description: "Your email" },
  { key: "{{user.phone}}", description: "Your phone" },
  { key: "{{user.signature}}", description: "Your email signature" },
];

export const TemplateEditor = ({ value, onChange }: TemplateEditorProps) => {
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [selectedVariable, setSelectedVariable] = useState<string>("");

  const insertVariable = (variable: string) => {
    if (!variable) return;

    const textarea = document.getElementById(
      "template-body",
    ) as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newValue =
      value.substring(0, start) + variable + value.substring(end);

    onChange(newValue);

    // Reset selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + variable.length,
        start + variable.length,
      );
    }, 0);

    setSelectedVariable("");
  };

  const getPreview = () => {
    // Replace variables with sample data
    let preview = value;
    const sampleData: Record<string, string> = {
      "{{contact.name}}": "John Doe",
      "{{contact.firstName}}": "John",
      "{{contact.lastName}}": "Doe",
      "{{contact.email}}": "john.doe@example.com",
      "{{contact.phone}}": "+1 (555) 123-4567",
      "{{company.name}}": "Acme Corporation",
      "{{deal.title}}": "Q4 Software License",
      "{{deal.value}}": "$50,000",
      "{{deal.stage}}": "Negotiation",
      "{{user.name}}": "Your Name",
      "{{user.email}}": "you@company.com",
      "{{user.phone}}": "+1 (555) 987-6543",
      "{{user.signature}}": "Best regards,\nYour Name\nYour Company",
    };

    Object.entries(sampleData).forEach(([key, sampleValue]) => {
      preview = preview.replace(
        new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
        sampleValue,
      );
    });

    return preview;
  };

  const wordCount = value.trim().split(/\s+/).filter(Boolean).length;
  const charCount = value.length;

  return (
    <div className="space-y-4">
      {/* Variable Selector */}
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Label>Insert Variable</Label>
          <Select value={selectedVariable} onValueChange={setSelectedVariable}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select a variable to insert" />
            </SelectTrigger>
            <SelectContent>
              {AVAILABLE_VARIABLES.map((variable) => (
                <SelectItem key={variable.key} value={variable.key}>
                  <div>
                    <div className="font-mono text-sm">{variable.key}</div>
                    <div className="text-xs text-gray-500">
                      {variable.description}
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          onClick={() => insertVariable(selectedVariable)}
          disabled={!selectedVariable}
        >
          Insert
        </Button>
      </div>

      {/* Editor Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="edit">
            <Type className="h-4 w-4 mr-2" />
            Edit
          </TabsTrigger>
          <TabsTrigger value="preview">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="edit" className="space-y-2">
          <Textarea
            id="template-body"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter your email template content here...

You can use variables like {{contact.name}} to personalize the email."
            className="min-h-[400px] font-mono text-sm"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>{wordCount} words</span>
            <span>{charCount} characters</span>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="space-y-2">
          <div className="min-h-[400px] border rounded-md p-4 bg-white">
            <div className="prose prose-sm max-w-none">
              <pre className="whitespace-pre-wrap font-sans">
                {getPreview()}
              </pre>
            </div>
          </div>
          <p className="text-xs text-gray-500">
            This is a preview with sample data. Variables will be replaced with
            actual data when sending.
          </p>
        </TabsContent>
      </Tabs>

      {/* Variable Reference */}
      <details className="border rounded-lg p-4">
        <summary className="cursor-pointer font-medium text-sm flex items-center gap-2">
          <Code className="h-4 w-4" />
          Available Variables Reference
        </summary>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {AVAILABLE_VARIABLES.map((variable) => (
            <div key={variable.key} className="flex items-start gap-2">
              <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">
                {variable.key}
              </code>
              <span className="text-gray-600 text-xs">
                {variable.description}
              </span>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
};
