export interface CreateToDoTaskRequest {
  name: string;
  description: string;
  availableFromUtc?: Date | null;
  deadlineUtc?: Date | null;
}

export interface ToDoTaskQuery {
  search?: string | null;
  completed?: boolean | null;
  availableAfter?: Date | null;
  dueBefore?: Date | null;
  overDue: boolean;
  page: number;
  pageSize: number;
}

export interface ToDoTaskResponse {
  id: string;

  name: string;
  description: string;

  availableFromUtc?: Date | null;
  deadlineUtc?: Date | null;

  isCompleted: boolean;
  completedOn: Date;

  createdAtUtc: Date;
  updatedAtUtc?: Date | null;

  createdById: string;
  createdByName: string;

  modifiedById?: string | null;
  modifiedByName: string;

  ownerId: string;
  ownerName: string;
}

export interface UpdateToDoTaskRequest {
  name: string;
  description: string;
  availableFromUtc?: Date | null;
  deadlineUtc?: Date | null;
}