'use client';

import { useState, useEffect, useCallback } from 'react';
import { productsService } from '@/services';
import {
  Product,
  ProductCategory,
  ProductUnit,
  CreateProductDto,
  UpdateProductDto,
  QueryProductDto,
} from '@/types';


export function useProducts(initialQuery: QueryProductDto = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1, limit: 10 });
  const [query, setQuery] = useState<QueryProductDto>({ page: 1, limit: 10, ...initialQuery });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await productsService.getAll(query);
      setProducts(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data produk.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const create = async (dto: CreateProductDto) => {
    await productsService.create(dto);
    fetchProducts();
  };

  const update = async (id: string, dto: Partial<CreateProductDto>) => {
    await productsService.update(id, dto);
    fetchProducts();
  };

  const remove = async (id: string) => {
    await productsService.remove(id);
    fetchProducts();
  };

  return { products, meta, query, setQuery, loading, error, create, update, remove, refetch: fetchProducts };
}

export function useProductMeta() {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [units, setUnits] = useState<ProductUnit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([productsService.getCategories(), productsService.getUnits()])
      .then(([catRes, unitRes]) => {
        setCategories(catRes.data);
        setUnits(unitRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { categories, units, loading };
}