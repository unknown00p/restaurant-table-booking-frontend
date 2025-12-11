import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "../ui/Button";
import { useThemeStore } from "../../zustand/ThemeContext";
import { Menu, X, Bell, Sun, Moon, User, Search } from "lucide-react";

interface AdminHeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({
  toggleSidebar,
  isSidebarOpen,
}) => {
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();
  const [notifications] = useState(3);

  // Determine title based on current path
  const getPageTitle = () => {
    const path = location.pathname;

    if (path === "/admin") return "Dashboard";
    if (path.startsWith("/admin/restaurants")) return "Restaurants";
    if (path.startsWith("/admin/reservations")) return "Reservations";
    if (path.startsWith("/admin/customers")) return "Customers";
    if (path.startsWith("/admin/settings")) return "Settings";

    return "Admin Panel";
  };

  return (
    <header className="bg-white dark:bg-secondary-900 border-b border-secondary-200 dark:border-secondary-800 h-16 flex items-center px-4 sticky top-0 z-30">
      <div className="flex items-center w-full">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-md text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 mr-2"
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <h1 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white md:pl-2">
          {getPageTitle()}
        </h1>

        <div className="ml-auto flex items-center space-x-4">
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search..."
              className="w-64 px-4 py-2 pr-10 rounded-md border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <Search
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-500"
              size={18}
            />
          </div>

          <button
            className="relative p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800"
            aria-label="Notifications"
          >
            <Bell size={20} />
            {notifications > 0 && (
              <span className="absolute top-0 right-0 h-5 w-5 text-xs font-medium flex items-center justify-center bg-primary-600 text-white rounded-full">
                {notifications}
              </span>
            )}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="border-l border-secondary-200 dark:border-secondary-700 h-6 mx-2"></div>

          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<User size={20} />}
              className="text-secondary-700 dark:text-secondary-300"
            >
              Admin
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
