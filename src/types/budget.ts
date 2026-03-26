export interface BudgetItem {
  id: string;
  budgetId: string;
  description: string;
  quantity: number;
  budgetAmount: number;
  usedAmount?: number | null;
  createdAt: string;
}

export interface Budget {
  id: string;
  documentNo: string;
  date: string;
  totalBudget: number;
  note?: string | null;
  items?: BudgetItem[];
  createdAt: string;
  updatedAt: string;
}