import { Eye, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import type { EmailTemplate } from "../../types/email-template.types";

interface TemplatePreviewProps {
  template: EmailTemplate;
  variables?: Record<string, string>;
}

const DEFAULT_VARIABLES: Record<string, string> = {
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

export const TemplatePreview = ({
  template,
  variables,
}: TemplatePreviewProps) => {
  const replaceVariables = (text: string) => {
    let result = text;
    const varsToUse = variables || DEFAULT_VARIABLES;

    Object.entries(varsToUse).forEach(([key, value]) => {
      result = result.replace(
        new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
        value,
      );
    });

    return result;
  };

  const previewSubject = replaceVariables(template.subject);
  const previewBody = replaceVariables(template.body);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-blue-600" />
          Template Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="rendered" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="rendered">
              <Mail className="h-4 w-4 mr-2" />
              Rendered
            </TabsTrigger>
            <TabsTrigger value="raw">Raw Template</TabsTrigger>
          </TabsList>

          {/* Rendered Preview */}
          <TabsContent value="rendered" className="space-y-4">
            <div className="border rounded-lg overflow-hidden">
              {/* Email Header */}
              <div className="bg-gray-50 border-b px-6 py-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">
                      From:
                    </span>
                    <span className="text-sm text-gray-600">
                      {DEFAULT_VARIABLES["{{user.email}}"]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">
                      To:
                    </span>
                    <span className="text-sm text-gray-600">
                      {DEFAULT_VARIABLES["{{contact.email}}"]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">
                      Subject:
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {previewSubject}
                    </span>
                  </div>
                </div>
              </div>

              {/* Email Body */}
              <div className="bg-white p-6">
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-gray-800">
                    {previewBody}
                  </pre>
                </div>
              </div>

              {/* Email Footer */}
              <div className="bg-gray-50 border-t px-6 py-3">
                <p className="text-xs text-gray-500">
                  This is a preview with sample data. Actual emails will use
                  real contact data.
                </p>
              </div>
            </div>

            {/* Mobile Preview */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Mobile View
              </p>
              <div className="mx-auto max-w-sm border-2 border-gray-300 rounded-2xl overflow-hidden shadow-lg">
                <div className="bg-gray-100 px-4 py-2 border-b">
                  <p className="text-xs font-semibold truncate">
                    {previewSubject}
                  </p>
                  <p className="text-xs text-gray-600 truncate">
                    {DEFAULT_VARIABLES["{{user.email}}"]}
                  </p>
                </div>
                <div className="bg-white p-4 max-h-48 overflow-y-auto">
                  <p className="text-xs whitespace-pre-wrap">
                    {previewBody.substring(0, 200)}...
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Raw Template */}
          <TabsContent value="raw" className="space-y-4">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-700">
                  Subject Template
                </Label>
                <div className="mt-1 bg-gray-50 border rounded-md p-3">
                  <code className="text-sm text-gray-800">
                    {template.subject}
                  </code>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">
                  Body Template
                </Label>
                <div className="mt-1 bg-gray-50 border rounded-md p-3 max-h-96 overflow-auto">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                    {template.body}
                  </pre>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">
                  Template Info
                </Label>
                <div className="mt-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Category:</span>
                    <Badge>{template.category}</Badge>
                  </div>
                  {template.description && (
                    <div className="flex items-start gap-2">
                      <span className="text-sm text-gray-600">
                        Description:
                      </span>
                      <span className="text-sm text-gray-800">
                        {template.description}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

// Helper component for labels
const Label = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => <div className={className}>{children}</div>;
