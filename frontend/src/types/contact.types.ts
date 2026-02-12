export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position?: string;
  companyId?: string;
  company?: {
    id: string;
    name: string;
  };
  status: "active" | "inactive" | "lead";
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position?: string;
  companyId?: string;
  status?: "active" | "inactive" | "lead";
  tags?: string[];
}

export interface UpdateContactData extends Partial<CreateContactData> {}
