export interface CreateUserDto {
  name: string;
  email: string;
  phone?: string;
  password: string;
  accessLevelId?: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  phone?: string;
  accessLevelId?: string;
}