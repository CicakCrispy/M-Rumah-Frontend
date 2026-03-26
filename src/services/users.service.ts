import { api } from '@/lib/api';
import { User } from '@/types/user';
import { ApiResponse } from '@/types/api';
import { CreateUserDto, UpdateUserDto } from '@/types/dto/user.dto';

export const usersService = {
  getAll: (params: { page: number; limit: number }) =>
    api.get<ApiResponse<User[]>>('/users', { params }),

  create: (dto: CreateUserDto) =>
    api.post('/users', dto),

  update: (id: string, dto: UpdateUserDto) =>
    api.patch(`/users/${id}`, dto),

  remove: (id: string) =>
    api.delete(`/users/${id}`),
};