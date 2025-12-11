import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { X } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-secondary-50 dark:bg-secondary-950">
      {/* Desktop Sidebar */}
      <AdminSidebar />
      
      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={toggleSidebar}></div>
          <div className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-secondary-900 z-50 overflow-y-auto">
            <div className="p-4 flex justify-between items-center border-b border-secondary-200 dark:border-secondary-800">
              <h2 className="text-lg font-medium text-secondary-900 dark:text-white">Admin Menu</h2>
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-md text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              <AdminSidebar />
            </div>
          </div>
        </div>
      )}
      
      <div className="flex flex-col flex-1 overflow-hidden">
        <AdminHeader toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;