"use client";

import React, { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  User,
  LogOut,
  Settings,
  UserIcon,
} from "lucide-react";
import { UserRole } from "@/types/database";
import { useAuth } from "./AuthContext";

interface TopBarProps {
  title?: string;
  onMenuClick: () => void;
  userName?: string;
  userRole?: UserRole;
  notificationCount?: number;
}

export default function TopBar({
  title = "Dashboard",
  onMenuClick,
  userName = "User",
  userRole = "customer",
  notificationCount = 0,
}: TopBarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    setShowUserMenu(false);
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "text-red-600";
      case "manager":
        return "text-blue-600";
      case "employee":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button
              className="lg:hidden text-gray-500 hover:text-gray-700"
              onClick={onMenuClick}
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="ml-4 lg:ml-0 text-xl font-semibold text-gray-900">
              {title}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#4A2252] focus:border-[#4A2252]"
              />
            </div>

            <button className="relative text-gray-500 hover:text-gray-700">
              <Bell className="h-6 w-6" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#4A2252] text-white text-xs rounded-full flex items-center justify-center">
                  {notificationCount > 99 ? "99+" : notificationCount}
                </span>
              )}
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-3 focus:outline-none"
              >
                <div className="w-8 h-8 bg-[#4A2252] rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-700">
                    {userName}
                  </p>
                  <p className={`text-xs capitalize ${getRoleColor(userRole)}`}>
                    {userRole}
                  </p>
                </div>
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">
                      {userName}
                    </p>
                    <p
                      className={`text-xs capitalize ${getRoleColor(userRole)}`}
                    >
                      {userRole}
                    </p>
                  </div>

                  <a
                    href="/profile"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <UserIcon className="mr-3 h-4 w-4" />
                    Your Profile
                  </a>

                  <a
                    href="/settings"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <Settings className="mr-3 h-4 w-4" />
                    Settings
                  </a>

                  <button
                    onClick={handleSignOut}
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut className="mr-3 h-4 w-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close menu */}
      {showUserMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </div>
  );
}
