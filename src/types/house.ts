export interface House {
  id: string;
  name: string;
  address?: string | null;
  note?: string | null;
  responsibleId?: string | null;
  createdAt: string;
  updatedAt: string;
}