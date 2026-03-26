
// CORE TYPES
export * from './user';
export * from './task';
export * from './product';
export * from './house';
export * from './budget';
export * from './enum';
export * from './api';
export * from './access-level';
export * from './auth';

// DTO (yang memang ADA saja)
export * from './dto/house.dto';
export * from './dto/product.dto';
export * from './dto/user.dto';
export * from './dto/budget.dto';
export * from './dto/task.dto';
export * from './dto/access-level.dto';


// ─── Loading & Error state ─────────────────────────────────────────────────
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string;
}



// ─── Budget (tambahkan status) ─────────────────────────────────────────────
export type BudgetStatus = 'DRAFT' | 'APPROVED' | 'REJECTED';


