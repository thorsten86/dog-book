"use client";

import React from "react";
import {
  X,
  Home,
  BookOpen,
  Calendar,
  Users,
  Settings,
  PawPrint,
  Camera,
  MessageCircle,
  Shield,
  UserCheck,
} from "lucide-react";
import { UserRole } from "@/types/database";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userRole?: UserRole;
}

const getNavigationItems = (userRole: UserRole = "customer") => {
  const baseNavigation = [
    {
      name: "Dashboard",
      href: "/",
      icon: Home,
      current: true,
      roles: ["customer", "employee", "manager", "admin"],
    },
    {
      name: "My Dogs",
      href: "/dogs",
      icon: PawPrint,
      current: false,
      roles: ["customer", "employee", "manager", "admin"],
    },
    {
      name: "Photo Album",
      href: "/photos",
      icon: Camera,
      current: false,
      roles: ["customer", "employee", "manager", "admin"],
    },
    {
      name: "Health Records",
      href: "/health",
      icon: BookOpen,
      current: false,
      roles: ["customer", "employee", "manager", "admin"],
    },
    {
      name: "Appointments",
      href: "/appointments",
      icon: Calendar,
      current: false,
      roles: ["customer", "employee", "manager", "admin"],
    },
  ];

  const employeeNavigation = [
    {
      name: "Customer Management",
      href: "/customers",
      icon: Users,
      current: false,
      roles: ["employee", "manager", "admin"],
    },
    {
      name: "Messages",
      href: "/messages",
      icon: MessageCircle,
      current: false,
      roles: ["employee", "manager", "admin"],
    },
  ];

  const managerNavigation = [
    {
      name: "Team Management",
      href: "/team",
      icon: UserCheck,
      current: false,
      roles: ["manager", "admin"],
    },
    {
      name: "Reports",
      href: "/reports",
      icon: BookOpen,
      current: false,
      roles: ["manager", "admin"],
    },
  ];

  const adminNavigation = [
    {
      name: "User Management",
      href: "/admin/users",
      icon: Shield,
      current: false,
      roles: ["admin"],
    },
    {
      name: "System Settings",
      href: "/admin/settings",
      icon: Settings,
      current: false,
      roles: ["admin"],
    },
  ];

  const settingsNavigation = [
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
      current: false,
      roles: ["customer", "employee", "manager", "admin"],
    },
  ];

  const allNavigation = [
    ...baseNavigation,
    ...employeeNavigation,
    ...managerNavigation,
    ...adminNavigation,
    ...settingsNavigation,
  ];

  // Filter navigation based on user role
  return allNavigation.filter((item) => item.roles.includes(userRole));
};

export default function Sidebar({
  isOpen,
  onClose,
  userRole = "customer",
}: SidebarProps) {
  const navigation = getNavigationItems(userRole);

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800";
      case "manager":
        return "bg-blue-100 text-blue-800";
      case "employee":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={onClose}
          />
        </div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 bg-[#4A2252]">
          <div className="flex items-center space-x-2">
            <PawPrint className="h-8 w-8 text-white" />
            <span className="text-xl font-bold text-white">DogBook</span>
          </div>
          <button
            className="lg:hidden text-white hover:text-gray-200"
            onClick={onClose}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* User role badge */}
        <div className="px-4 py-3 border-b border-gray-200">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getRoleBadgeColor(
              userRole
            )}`}
          >
            {userRole}
          </span>
        </div>

        <nav className="mt-4 px-4 space-y-2 flex-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  item.current
                    ? "bg-purple-100 text-[#4A2252] border-r-4 border-[#4A2252]"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Upgrade section - only show for customers */}
        {userRole === "customer" && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#4A2252]">
                Upgrade to Pro
              </h3>
              <p className="text-xs text-purple-700 mt-1">
                Get unlimited storage and premium features
              </p>
              <button className="mt-2 w-full bg-[#4A2252] text-white text-xs py-2 px-3 rounded-md hover:bg-[#3a1a42] transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
