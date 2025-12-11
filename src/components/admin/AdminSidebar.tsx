import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { cn } from '../../utils/cn';
import {
  LayoutDashboard,
  Utensils,
  Calendar,
  Users,
  Settings,
  LogOut,
} from 'lucide-react';

interface SidebarNavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  to,
  icon,
  label,
  isActive
}) => {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
        isActive 
          ? "bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300 font-medium" 
          : "text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-secondary-900 dark:hover:text-secondary-200"
      )}
    >
      <span className={isActive ? "text-primary-600 dark:text-primary-400" : ""}>{icon}</span>
      <span>{label}</span>
    </Link>
  );
};

const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="h-screen bg-white dark:bg-secondary-900 border-r border-secondary-200 dark:border-secondary-800 w-64 flex-shrink-0 hidden md:block">
      <div className="flex flex-col h-full">
        <div className="p-6">
          <Logo size="md" />
        </div>
        
        <nav className="mt-4 flex-1 px-4 space-y-1">
          <SidebarNavItem
            to="/admin"
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            isActive={currentPath === '/admin'}
          />
          <SidebarNavItem
            to="/admin/restaurants"
            icon={<Utensils size={20} />}
            label="Restaurants"
            isActive={currentPath.startsWith('/admin/restaurants')}
          />
          <SidebarNavItem
            to="/admin/reservations"
            icon={<Calendar size={20} />}
            label="Reservations"
            isActive={currentPath.startsWith('/admin/reservations')}
          />
          <SidebarNavItem
            to="/admin/customers"
            icon={<Users size={20} />}
            label="Customers"
            isActive={currentPath.startsWith('/admin/customers')}
          />
          <SidebarNavItem
            to="/admin/settings"
            icon={<Settings size={20} />}
            label="Settings"
            isActive={currentPath.startsWith('/admin/settings')}
          />
        </nav>
        
        <div className="p-6 border-t border-secondary-200 dark:border-secondary-800">
          <Link
            to="/"
            className="flex items-center space-x-3 text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-secondary-200 transition-colors"
          >
            <LogOut size={20} />
            <span>Exit Admin</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;