export interface User {
  id: string;
  name: string;
  phone?: string | null;
  email: string;
  accessLevelId?: string | null;
  createdAt: string;
  updatedAt: string;
}

