export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: any;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}


export interface PaginationMeta {
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}


export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}