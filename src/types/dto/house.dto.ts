export interface CreateHouseDto {
  name: string;
  address?: string;
  note?: string;
  responsibleId?: string;
}

export interface UpdateHouseDto {
  name?: string;
  address?: string;
  note?: string;
  responsibleId?: string;
}

export interface QueryHouseDto {
  page?: number;
  limit?: number;
}