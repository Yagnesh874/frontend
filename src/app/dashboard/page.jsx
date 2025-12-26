"use client";
import React, { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  LayoutDashboard,
  Users,
  Folder,
  CheckSquare,
  BarChart3,
  Shield,
  Settings,
  User,
  ChevronDown,
  LogOut,
  Briefcase,
  FileText,
  Bell,
  Key,
} from "lucide-react";
import Image from "next/image";
import { useAuth } from "../context/AuthContext";

const Page = () => {
  const { logout } = useAuth();

  // State to manage expanded sections
  const [expanded, setExpanded] = useState({
    dashboard: true,
    userManagement: false,
    projectManagement: false,
    taskManagement: false,
    reports: false,
    roles: false,
    systemSettings: false,
    profile: false,
  });

  const toggle = (section) => {
    setExpanded({ ...expanded, [section]: !expanded[section] });
  };

  // Sidebar menu items data
  const menuItems = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      label: "Dashboard Home",
      subItems: ["Overview Cards", "Activity Feed", "Quick Stats"],
    },
    {
      id: "userManagement",
      icon: Users,
      label: "User Management",
      subItems: [
        { label: "Employees", items: ["View List", "Add Employee", "Edit"] },
        { label: "Team Leads", items: ["View List", "Add TL", "Edit"] },
        { label: "HR", items: ["View List", "Add HR", "Edit"] },
      ],
    },
    {
      id: "projectManagement",
      icon: Folder,
      label: "Project Management",
      subItems: ["All Projects", "Create New", "Edit Project", "Archive"],
    },
    {
      id: "taskManagement",
      icon: CheckSquare,
      label: "Task Management",
      subItems: ["All Tasks", "Assign Tasks", "Track Progress", "Reports"],
    },
    {
      id: "reports",
      icon: BarChart3,
      label: "Reports & Analytics",
      subItems: [
        "Performance",
        "Project Progress",
        "Task Completion",
        "Custom",
      ],
    },
    {
      id: "roles",
      icon: Shield,
      label: "Roles & Permissions",
      subItems: ["Manage Roles", "Set Permissions", "Audit Logs"],
    },
    {
      id: "systemSettings",
      icon: Settings,
      label: "System Settings",
      subItems: ["Notifications", "Workflows", "Integrations", "System Logs"],
    },
    {
      id: "profile",
      icon: User,
      label: "Profile & Account",
      subItems: ["My Profile", "Change Password", "Preferences"],
    },
  ];

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <aside className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-gray-300 min-h-screen p-5 overflow-y-auto border-r border-gray-700 shadow-xl">
        {/* Header with Logo */}
        <div className="mb-8 pt-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Briefcase size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Admin Panel</h1>
              <p className="text-xs text-gray-400">Management Dashboard</p>
            </div>
          </div>

          {/* User Info */}
          {/* <div className="mt-6 p-3 bg-gray-800/50 rounded-lg"> */}
          {/* <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                AJ
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs text-gray-400">Super Administrator</p>
              </div>
              <div className="relative">
                <div className="w-2 h-2 bg-green-500 rounded-full absolute -top-1 -right-1 animate-pulse"></div>
                <Bell size={18} className="text-gray-400" />
              </div>
            </div> */}
          {/* </div> */}
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => toggle(item.id)}
                className={`flex justify-between items-center w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                  expanded[item.id]
                    ? "bg-blue-900/30 text-blue-300 border-l-4 border-blue-500"
                    : "hover:bg-gray-800/50 text-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </div>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    expanded[item.id] ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expanded[item.id] && (
                <div className="mt-1 ml-4 pl-7 border-l border-gray-700/50 space-y-1">
                  {item.subItems.map((subItem, index) =>
                    typeof subItem === "string" ? (
                      <a
                        key={index}
                        href="#"
                        className="flex items-center gap-2 px-3 py-2 text-sm rounded hover:bg-gray-800/30 hover:text-white transition-colors"
                      >
                        <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                        {subItem}
                      </a>
                    ) : (
                      <div key={index} className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 px-3 py-1">
                          {subItem.label}
                        </p>
                        {subItem.items.map((child, idx) => (
                          <a
                            key={idx}
                            href="#"
                            className="flex items-center gap-2 px-3 py-2 text-sm rounded hover:bg-gray-800/30 hover:text-white transition-colors ml-2"
                          >
                            <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                            {child}
                          </a>
                        ))}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Quick Actions & Logout */}
        <div className="mt-8 pt-6 border-t border-gray-700/50">
          <div className="grid grid-cols-2 gap-2 mb-6">
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg text-sm transition-colors">
              <Settings size={16} />
              Settings
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg text-sm transition-colors">
              <FileText size={16} />
              Docs
            </button>
          </div>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-gradient-to-r from-red-600/20 to-red-700/20 hover:from-red-600/30 hover:to-red-700/30 text-red-400 hover:text-red-300 rounded-lg font-medium border border-red-800/30 transition-all duration-200 group"
          >
            <LogOut size={18} className="group-hover:animate-pulse" />
            <span>Logout</span>
            <div className="ml-auto text-xs text-gray-500">Ctrl + L</div>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Version 2.1.0 • Last updated today
          </p>
        </div>
      </aside>
    </ProtectedRoute>
  );
};

export default Page;
