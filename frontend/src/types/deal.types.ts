export interface Deal {
  id: string;
  title: string;
  value: number;
  stage:
    | "lead"
    | "qualified"
    | "proposal"
    | "negotiation"
    | "closed_won"
    | "closed_lost";
  probability: number;
  expectedCloseDate?: string;
  actualCloseDate?: string;
  contactId?: string;
  companyId?: string;
  assignedToId: string;
  contact?: {
    id: string;
    firstName: string;
    lastName: string;
  };
  company?: {
    id: string;
    name: string;
  };
  assignedTo: {
    id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateDealData {
  title: string;
  value: number;
  stage?:
    | "lead"
    | "qualified"
    | "proposal"
    | "negotiation"
    | "closed_won"
    | "closed_lost";
  probability?: number;
  expectedCloseDate?: string;
  contactId?: string;
  companyId?: string;
  assignedToId: string;
}

export interface UpdateDealData extends Partial<CreateDealData> {}
