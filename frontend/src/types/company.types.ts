export interface Company {
  id: string;
  name: string;
  website?: string;
  industry?: string;
  size?: string;
  address?: string;
  city?: string;
  country?: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    contacts: number;
    deals: number;
  };
}

export interface CreateCompanyData {
  name: string;
  website?: string;
  industry?: string;
  size?: string;
  address?: string;
  city?: string;
  country?: string;
}

export interface UpdateCompanyData extends Partial<CreateCompanyData> {}
