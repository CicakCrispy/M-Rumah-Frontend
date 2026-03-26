import { TaskReferenceType, TaskStatus } from "./enum";


export interface Task {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  userId: string;
  referenceId?: string | null;
  referenceType?: TaskReferenceType | null;
  createdAt: string;
  updatedAt: string;
}
