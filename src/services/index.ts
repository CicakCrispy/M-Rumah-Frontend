import { api } from '@/lib/api';

export * from './auth.service';
export * from './users.service';

// ─── Auth ─────────────────────────────────────
export const authService = {
  signIn: (dto: any) => api.post('/auth/signin', dto),
  signUp: (dto: any) => api.post('/auth/signup', dto),
  signOut: () => api.post('/auth/signout'),
  refresh: () => api.post('/auth/refresh'),
};

// ─── Users ────────────────────────────────────
export const usersService = {
  getMe: () => api.get('/users/me'),
  getAll: (params?: { page?: number; limit?: number }) =>
    api.get('/users', { params }),
  getById: (id: string) => api.get(`/users/${id}`),
  create: (dto: any) => api.post('/users', dto),
  update: (id: string, dto: any) => api.patch(`/users/${id}`, dto),
  remove: (id: string) => api.delete(`/users/${id}`),
};

// ─── Houses ───────────────────────────────────
export const housesService = {
  getAll: (params?: any) =>
    api.get('/houses', { params }),
  getById: (id: string) => api.get(`/houses/${id}`),
  create: (dto: any) => api.post('/houses', dto),
  update: (id: string, dto: any) =>
    api.patch(`/houses/${id}`, dto),
  remove: (id: string) => api.delete(`/houses/${id}`),
  getPhotos: (id: string) => api.get(`/houses/${id}/photos`),
  addPhoto: (id: string, url: string) =>
    api.post(`/houses/${id}/photos`, { url }),
  removePhoto: (id: string, photoId: string) =>
    api.delete(`/houses/${id}/photos/${photoId}`),
};

// ─── Products ─────────────────────────────────
export const productsService = {
  getAll: (params?: any) =>
    api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  create: (dto: any) => api.post('/products', dto),
  update: (id: string, dto: any) =>
    api.patch(`/products/${id}`, dto),
  remove: (id: string) => api.delete(`/products/${id}`),
  getCategories: () => api.get('/products/categories'),
  createCategory: (name: string) =>
    api.post('/products/categories', { name }),
  getUnits: () => api.get('/products/units'),
  createUnit: (name: string) =>
    api.post('/products/units', { name }),
};

// ─── Budgets ──────────────────────────────────
export const budgetsService = {
  getAll: (params?: any) =>
    api.get('/budgets', { params }),
  getById: (id: string) => api.get(`/budgets/${id}`),
  create: (dto: any) => api.post('/budgets', dto),
  update: (id: string, dto: any) =>
    api.patch(`/budgets/${id}`, dto),
  remove: (id: string) => api.delete(`/budgets/${id}`),
  updateUsedAmount: (budgetId: string, itemId: string, usedAmount: number) =>
    api.patch(`/budgets/${budgetId}/items/${itemId}/used-amount`, { usedAmount }),
};

// ─── Tasks ────────────────────────────────────
export const tasksService = {
  getAll: (params?: any) =>
    api.get('/tasks', { params }),
  getById: (id: string) => api.get(`/tasks/${id}`),
  create: (dto: any) => api.post('/tasks', dto),
  update: (id: string, dto: any) =>
    api.patch(`/tasks/${id}`, dto),
  remove: (id: string) => api.delete(`/tasks/${id}`),
};

// ─── Access Level ─────────────────────────────
export const accessLevelService = {
  getAll: () => api.get('/access-level'),
  getById: (id: string) => api.get(`/access-level/${id}`),
  create: (dto: any) =>
    api.post('/access-level', dto),
  update: (id: string, dto: any) =>
    api.patch(`/access-level/${id}`, dto),
  syncPermissions: (id: string, menuKeys: string[]) =>
    api.patch(`/access-level/${id}/permissions`, { menuKeys }),
  remove: (id: string) => api.delete(`/access-level/${id}`),
};