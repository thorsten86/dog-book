"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "./AuthContext";
import { UserRole } from "@/types/database";

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  requireAuth?: boolean;
  fallback?: React.ReactNode;
}

export default function AuthGuard({
  children,
  requiredRole,
  requireAuth = true,
  fallback,
}: AuthGuardProps) {
  const { user, loading } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4A2252] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Check authentication requirement
  if (requireAuth && !user) {
    return fallback || <LoginRedirect />;
  }

  // Check role requirement
  if (requiredRole && user) {
    const hasRequiredRole = checkRolePermission(user.role, requiredRole);
    if (!hasRequiredRole) {
      return (
        <UnauthorizedAccess userRole={user.role} requiredRole={requiredRole} />
      );
    }
  }

  return <>{children}</>;
}

// Helper function to check role permissions
function checkRolePermission(
  userRole: UserRole,
  requiredRole: UserRole
): boolean {
  const roleHierarchy: Record<UserRole, number> = {
    customer: 1,
    employee: 2,
    manager: 3,
    admin: 4,
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

// Login redirect component
function LoginRedirect() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Authentication Required
        </h2>
        <p className="text-gray-600 mb-6">Please log in to access this page.</p>
        <Link
          href="/login"
          className="inline-block bg-[#4A2252] text-white px-6 py-2 rounded-md hover:bg-[#3a1a42] transition-colors"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}

// Unauthorized access component
function UnauthorizedAccess({
  userRole,
  requiredRole,
}: {
  userRole: UserRole;
  requiredRole: UserRole;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-4">
          You need {requiredRole} role or higher to access this page.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          Your current role:{" "}
          <span className="font-medium capitalize">{userRole}</span>
        </p>
        <Link
          href="/"
          className="inline-block bg-[#4A2252] text-white px-6 py-2 rounded-md hover:bg-[#3a1a42] transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
