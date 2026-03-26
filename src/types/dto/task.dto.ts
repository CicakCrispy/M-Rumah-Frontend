export interface CreateTaskDto {
  title: string;
  description?: string;
  userId: string;
  referenceId?: string;
  referenceType?: 'BUDGET';
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: 'PENDING' | 'PROCESS' | 'DONE' | 'CANCEL';
}