// Email Template Constants

export const TEMPLATE_CATEGORIES = [
  {
    value: "follow-up",
    label: "Follow Up",
    description: "Follow up with leads and contacts",
  },
  {
    value: "introduction",
    label: "Introduction",
    description: "Introduce yourself or your company",
  },
  {
    value: "proposal",
    label: "Proposal",
    description: "Send proposals and quotes",
  },
  {
    value: "thank-you",
    label: "Thank You",
    description: "Thank customers and partners",
  },
  {
    value: "reminder",
    label: "Reminder",
    description: "Send reminders for meetings or tasks",
  },
  {
    value: "newsletter",
    label: "Newsletter",
    description: "Regular newsletters and updates",
  },
  { value: "other", label: "Other", description: "Other template types" },
] as const;

export const TEMPLATE_VARIABLES = [
  {
    category: "Contact",
    variables: [
      {
        key: "{{contact.name}}",
        description: "Contact full name",
        example: "John Doe",
      },
      {
        key: "{{contact.firstName}}",
        description: "Contact first name",
        example: "John",
      },
      {
        key: "{{contact.lastName}}",
        description: "Contact last name",
        example: "Doe",
      },
      {
        key: "{{contact.email}}",
        description: "Contact email address",
        example: "john@example.com",
      },
      {
        key: "{{contact.phone}}",
        description: "Contact phone number",
        example: "+1 (555) 123-4567",
      },
      {
        key: "{{contact.title}}",
        description: "Contact job title",
        example: "Sales Manager",
      },
    ],
  },
  {
    category: "Company",
    variables: [
      {
        key: "{{company.name}}",
        description: "Company name",
        example: "Acme Corporation",
      },
      {
        key: "{{company.industry}}",
        description: "Company industry",
        example: "Technology",
      },
      {
        key: "{{company.website}}",
        description: "Company website",
        example: "www.acme.com",
      },
    ],
  },
  {
    category: "Deal",
    variables: [
      {
        key: "{{deal.title}}",
        description: "Deal title",
        example: "Q4 Software License",
      },
      { key: "{{deal.value}}", description: "Deal value", example: "$50,000" },
      {
        key: "{{deal.stage}}",
        description: "Current deal stage",
        example: "Negotiation",
      },
      {
        key: "{{deal.closeDate}}",
        description: "Expected close date",
        example: "2026-03-15",
      },
    ],
  },
  {
    category: "User (Sender)",
    variables: [
      {
        key: "{{user.name}}",
        description: "Your full name",
        example: "Jane Smith",
      },
      {
        key: "{{user.firstName}}",
        description: "Your first name",
        example: "Jane",
      },
      {
        key: "{{user.email}}",
        description: "Your email address",
        example: "jane@company.com",
      },
      {
        key: "{{user.phone}}",
        description: "Your phone number",
        example: "+1 (555) 987-6543",
      },
      {
        key: "{{user.title}}",
        description: "Your job title",
        example: "Account Executive",
      },
      {
        key: "{{user.signature}}",
        description: "Your email signature",
        example: "Best regards,\nJane Smith",
      },
    ],
  },
  {
    category: "Other",
    variables: [
      { key: "{{date}}", description: "Current date", example: "2026-02-11" },
      { key: "{{time}}", description: "Current time", example: "10:30 AM" },
    ],
  },
] as const;

// Sample data for template previews
export const SAMPLE_TEMPLATE_DATA: Record<string, string> = {
  // Contact
  "{{contact.name}}": "John Doe",
  "{{contact.firstName}}": "John",
  "{{contact.lastName}}": "Doe",
  "{{contact.email}}": "john.doe@example.com",
  "{{contact.phone}}": "+1 (555) 123-4567",
  "{{contact.title}}": "Sales Manager",

  // Company
  "{{company.name}}": "Acme Corporation",
  "{{company.industry}}": "Technology",
  "{{company.website}}": "www.acme.com",

  // Deal
  "{{deal.title}}": "Q4 Software License",
  "{{deal.value}}": "$50,000",
  "{{deal.stage}}": "Negotiation",
  "{{deal.closeDate}}": "2026-03-15",

  // User
  "{{user.name}}": "Jane Smith",
  "{{user.firstName}}": "Jane",
  "{{user.email}}": "jane@company.com",
  "{{user.phone}}": "+1 (555) 987-6543",
  "{{user.title}}": "Account Executive",
  "{{user.signature}}":
    "Best regards,\nJane Smith\nAccount Executive\nYour Company",

  // Other
  "{{date}}": new Date().toLocaleDateString(),
  "{{time}}": new Date().toLocaleTimeString(),
};

// Template examples
export const TEMPLATE_EXAMPLES = [
  {
    name: "Welcome Email",
    category: "introduction",
    subject: "Welcome to {{company.name}}!",
    body: `Hi {{contact.firstName}},

Welcome to {{company.name}}! We're thrilled to have you on board.

I'm {{user.firstName}}, and I'll be your main point of contact. If you have any questions or need assistance getting started, feel free to reach out.

Looking forward to working with you!

{{user.signature}}`,
  },
  {
    name: "Follow-up After Meeting",
    category: "follow-up",
    subject: "Great meeting you, {{contact.firstName}}!",
    body: `Hi {{contact.firstName}},

Thank you for taking the time to meet with me today. I enjoyed learning more about {{company.name}} and how we can help with {{deal.title}}.

As discussed, I'll send over the proposal by end of week. In the meantime, please don't hesitate to reach out if you have any questions.

Best regards,
{{user.name}}
{{user.title}}
{{user.email}}`,
  },
  {
    name: "Proposal Email",
    category: "proposal",
    subject: "Proposal for {{deal.title}}",
    body: `Dear {{contact.firstName}},

I'm pleased to share our proposal for {{deal.title}}.

The attached proposal outlines our recommended solution, timeline, and investment of {{deal.value}}. We believe this will help {{company.name}} achieve its goals effectively.

I'm available to discuss any questions you may have. Would you be available for a call this week?

{{user.signature}}`,
  },
];

// Analytics Date Range Presets
export const DATE_RANGE_PRESETS = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last7days", label: "Last 7 Days" },
  { value: "last30days", label: "Last 30 Days" },
  { value: "thisMonth", label: "This Month" },
  { value: "lastMonth", label: "Last Month" },
  { value: "thisQuarter", label: "This Quarter" },
  { value: "thisYear", label: "This Year" },
  { value: "custom", label: "Custom Range" },
] as const;

// Deal Stages for Pipeline
export const DEAL_STAGES = [
  { value: "lead", label: "Lead", color: "gray" },
  { value: "qualified", label: "Qualified", color: "blue" },
  { value: "proposal", label: "Proposal", color: "yellow" },
  { value: "negotiation", label: "Negotiation", color: "orange" },
  { value: "won", label: "Won", color: "green" },
  { value: "lost", label: "Lost", color: "red" },
] as const;

// Activity Types
export const ACTIVITY_TYPES = [
  { value: "call", label: "Call", icon: "Phone", color: "blue" },
  { value: "email", label: "Email", icon: "Mail", color: "green" },
  { value: "meeting", label: "Meeting", icon: "Calendar", color: "purple" },
  { value: "note", label: "Note", icon: "MessageSquare", color: "orange" },
  { value: "task", label: "Task", icon: "CheckSquare", color: "red" },
] as const;
