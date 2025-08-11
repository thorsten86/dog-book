"use client";

import React from "react";
import { PawPrint, Camera, Heart, Calendar } from "lucide-react";
import { theme } from "./theme";

const quickStats = [
  { name: "Total Dogs", value: "3", icon: PawPrint, color: "bg-[#4A2252]" },
  {
    name: "Photos Uploaded",
    value: "127",
    icon: Camera,
    color: "bg-green-500",
  },
  { name: "Health Records", value: "12", icon: Heart, color: "bg-red-500" },
  {
    name: "Upcoming Events",
    value: "2",
    icon: Calendar,
    color: "bg-purple-500",
  },
];

const recentActivities = [
  {
    id: 1,
    dog: "Buddy",
    activity: "Vaccination completed",
    time: "2 hours ago",
    type: "health",
  },
  {
    id: 2,
    dog: "Luna",
    activity: "New photo added",
    time: "4 hours ago",
    type: "photo",
  },
  {
    id: 3,
    dog: "Max",
    activity: "Weight recorded",
    time: "1 day ago",
    type: "health",
  },
  {
    id: 4,
    dog: "Bella",
    activity: "Grooming appointment",
    time: "2 days ago",
    type: "appointment",
  },
];

export default function DashboardContent() {
  return (
    <>
      {/* Welcome section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, John! 🐕
        </h2>
        <p className="text-gray-600">
          Here&apos;s what&apos;s happening with your furry friends today.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className={theme.cards.default + " p-6"}>
              <div className="flex items-center">
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <div className={theme.cards.default}>
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Recent Activities
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <PawPrint className="h-5 w-5 text-[#4A2252]" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.dog}
                      </p>
                      <p className="text-sm text-gray-600">
                        {activity.activity}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className={theme.cards.default}>
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Quick Actions
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <button
                className={`w-full py-2 px-4 rounded-md flex items-center justify-center space-x-2 ${theme.buttons.primary}`}
              >
                <Camera className="h-4 w-4" />
                <span>Add Photo</span>
              </button>
              <button
                className={`w-full py-2 px-4 rounded-md flex items-center justify-center space-x-2 ${theme.buttons.success}`}
              >
                <Heart className="h-4 w-4" />
                <span>Log Health Record</span>
              </button>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Schedule Appointment</span>
              </button>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className={theme.cards.default}>
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Upcoming Events
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#4A2252] rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Buddy&apos;s Vet Visit
                    </p>
                    <p className="text-xs text-gray-500">Tomorrow at 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Luna&apos;s Grooming
                    </p>
                    <p className="text-xs text-gray-500">Friday at 10:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
