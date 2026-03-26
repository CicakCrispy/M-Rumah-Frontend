export interface Product {
  id: string;
  code: string;
  name: string;
  categoryId: string;
  unitId: string;
  createdAt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  updatedAt: string;
}

export interface ProductUnit {
  id: string;
  name: string;
  updatedAt: string;
}
