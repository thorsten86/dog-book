// Theme configuration
export const theme = {
  colors: {
    primary: "#4A2252",
    primaryHover: "#3a1a42",
    primaryLight: "#f3f0f5",
    secondary: "#6b7280",
    success: "#10b981",
    danger: "#ef4444",
    warning: "#f59e0b",
    info: "#3b82f6",
  },

  // Common CSS classes for consistency
  buttons: {
    primary: "bg-[#4A2252] text-white hover:bg-[#3a1a42] transition-colors",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors",
    success: "bg-green-600 text-white hover:bg-green-700 transition-colors",
    danger: "bg-red-600 text-white hover:bg-red-700 transition-colors",
  },

  cards: {
    default: "bg-white rounded-lg shadow-sm border border-gray-200",
    hover:
      "bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow",
  },

  inputs: {
    default:
      "border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#4A2252] focus:border-[#4A2252]",
  },

  text: {
    primary: "text-[#4A2252]",
    secondary: "text-gray-600",
    muted: "text-gray-500",
  },
};

// Utility function to combine CSS classes
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// Common component variants
export const variants = {
  badge: {
    primary: "bg-[#4A2252] text-white",
    secondary: "bg-gray-100 text-gray-700",
    success: "bg-green-100 text-green-700",
    danger: "bg-red-100 text-red-700",
    warning: "bg-yellow-100 text-yellow-700",
  },

  alert: {
    primary: "bg-purple-50 border-purple-200 text-purple-800",
    success: "bg-green-50 border-green-200 text-green-800",
    danger: "bg-red-50 border-red-200 text-red-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
  },
};
