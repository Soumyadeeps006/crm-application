export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  assignedToId: string;
  relatedToId?: string;
  relatedToType?: "contact" | "company" | "deal";
  assignedTo: {
    id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  status?: "todo" | "in_progress" | "completed";
  priority?: "low" | "medium" | "high";
  dueDate?: string;
  assignedToId: string;
  relatedToId?: string;
  relatedToType?: "contact" | "company" | "deal";
}

export interface UpdateTaskData extends Partial<CreateTaskData> {}
