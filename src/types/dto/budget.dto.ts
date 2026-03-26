export interface CreateBudgetDto {
  documentNo: string;
  date: string;
  note?: string;
}

export interface UpdateBudgetDto {
  documentNo?: string;
  date?: string;
  note?: string;
}

export interface QueryBudgetDto {
  page?: number;
  limit?: number;
}