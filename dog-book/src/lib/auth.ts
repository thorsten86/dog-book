import { createClient } from "@/lib/supabase/client";
import { User, UserRole, ROLE_PERMISSIONS } from "@/types/database";

export const supabase = createClient();

// Get current user profile
export async function getCurrentUser(): Promise<User | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  return profile;
}

// Update user profile
export async function updateUserProfile(updates: Partial<User>) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Check if user has permission
export function hasPermission(
  userRole: UserRole,
  permission: keyof typeof ROLE_PERMISSIONS.admin
): boolean {
  return ROLE_PERMISSIONS[userRole][permission];
}

// Sign up with additional profile data
export async function signUpWithProfile(
  email: string,
  password: string,
  profileData: {
    full_name: string;
    mobile_phone?: string;
    city?: string;
    whatsapp_consent?: boolean;
  }
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: profileData.full_name,
        mobile_phone: profileData.mobile_phone,
        city: profileData.city,
        whatsapp_consent: profileData.whatsapp_consent || false,
      },
    },
  });

  return { data, error };
}

// Sign in and update last login
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (data.user && !error) {
    // Update last login timestamp
    await supabase
      .from("users")
      .update({ last_login: new Date().toISOString() })
      .eq("id", data.user.id);
  }

  return { data, error };
}

// Sign out
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

// Admin function: Get all users
export async function getAllUsers(): Promise<User[]> {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
}

// Admin function: Update user role
export async function updateUserRole(userId: string, role: UserRole) {
  const { data, error } = await supabase
    .from("users")
    .update({ role })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Admin function: Toggle user active status
export async function toggleUserStatus(userId: string, isActive: boolean) {
  const { data, error } = await supabase
    .from("users")
    .update({ is_active: isActive })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}
