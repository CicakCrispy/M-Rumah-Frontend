export interface MenuPermission {
  id: string;
  menuKey: string;
  accessLevelId: string;
}

export interface AccessLevel {
  id: string;
  name: string;
  permissions: MenuPermission[];
}