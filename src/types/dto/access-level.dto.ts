export interface CreateAccessLevelDto {
  name: string;
}

export interface UpdateAccessLevelDto {
  name?: string;
}

export interface SyncPermissionsDto {
  menuKeys: string[];
}