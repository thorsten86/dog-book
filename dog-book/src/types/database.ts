export type UserRole = "customer" | "employee" | "manager" | "admin";

export interface User {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string | null;
  email: string;
  mobile_phone: string | null;
  role: UserRole;
  is_active: boolean;
  city: string | null;
  whatsapp_consent: boolean;
  avatar_url: string | null;
  last_login: string | null;
}

export interface UserInsert {
  id?: string;
  full_name?: string | null;
  email: string;
  mobile_phone?: string | null;
  role?: UserRole;
  is_active?: boolean;
  city?: string | null;
  whatsapp_consent?: boolean;
  avatar_url?: string | null;
}

export interface UserUpdate {
  full_name?: string | null;
  mobile_phone?: string | null;
  role?: UserRole;
  is_active?: boolean;
  city?: string | null;
  whatsapp_consent?: boolean;
  avatar_url?: string | null;
  last_login?: string | null;
}

// Role permissions helper
export const ROLE_PERMISSIONS = {
  customer: {
    canViewAllUsers: false,
    canEditAllUsers: false,
    canManageRoles: false,
    canAccessAdminPanel: false,
  },
  employee: {
    canViewAllUsers: false,
    canEditAllUsers: false,
    canManageRoles: false,
    canAccessAdminPanel: false,
  },
  manager: {
    canViewAllUsers: true,
    canEditAllUsers: false,
    canManageRoles: false,
    canAccessAdminPanel: true,
  },
  admin: {
    canViewAllUsers: true,
    canEditAllUsers: true,
    canManageRoles: true,
    canAccessAdminPanel: true,
  },
} as const;
