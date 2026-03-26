export interface CreateProductDto {
  code: string;
  name: string;
  categoryId: string;
  unitId: string;
}

export interface UpdateProductDto {
  code?: string;
  name?: string;
  categoryId?: string;
  unitId?: string;
}

export interface QueryProductDto {
  page?: number;
  limit?: number;
}