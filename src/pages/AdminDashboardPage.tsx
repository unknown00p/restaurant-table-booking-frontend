import React from 'react';
import AdminLayout from '../components/admin/AdminLayout';
import { Card, CardContent } from '../components/ui/Card';
import { ArrowUp, ArrowDown, Users, Calendar, Utensils, DollarSign } from 'lucide-react';

const AdminDashboardPage: React.FC = () => {
  // Mock data for the dashboard
  const stats = [
    {
      title: 'Total Reservations',
      value: '1,248',
      change: '+12.5%',
      isIncrease: true,
      icon: <Calendar size={24} className="text-primary-600 dark:text-primary-400" />
    },
    {
      title: 'Total Customers',
      value: '3,427',
      change: '+5.2%',
      isIncrease: true,
      icon: <Users size={24} className="text-accent-600 dark:text-accent-400" />
    },
    {
      title: 'Active Restaurants',
      value: '47',
      change: '+3.1%',
      isIncrease: true,
      icon: <Utensils size={24} className="text-success-600 dark:text-success-400" />
    },
    {
      title: 'Monthly Revenue',
      value: '$12,458',
      change: '-2.3%',
      isIncrease: false,
      icon: <DollarSign size={24} className="text-warning-600 dark:text-warning-400" />
    }
  ];

  // Mock data for recent reservations
  const recentReservations = [
    {
      id: 'RES-001',
      customerName: 'John Smith',
      restaurantName: 'Trattoria Bella Italia',
      date: '2023-06-10',
      time: '19:30',
      partySize: 2,
      status: 'confirmed'
    },
    {
      id: 'RES-002',
      customerName: 'Emily Johnson',
      restaurantName: 'Sakura Japanese Grill',
      date: '2023-06-09',
      time: '20:00',
      partySize: 4,
      status: 'confirmed'
    },
    {
      id: 'RES-003',
      customerName: 'Michael Brown',
      restaurantName: 'Le Petit Bistro',
      date: '2023-06-09',
      time: '18:30',
      partySize: 2,
      status: 'pending'
    },
    {
      id: 'RES-004',
      customerName: 'Sarah Wilson',
      restaurantName: 'Trattoria Bella Italia',
      date: '2023-06-08',
      time: '19:00',
      partySize: 6,
      status: 'cancelled'
    },
    {
      id: 'RES-005',
      customerName: 'Robert Garcia',
      restaurantName: 'Sakura Japanese Grill',
      date: '2023-06-08',
      time: '20:30',
      partySize: 2,
      status: 'completed'
    }
  ];

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-serif font-bold text-secondary-900 dark:text-white">
          Dashboard Overview
        </h2>
        <p className="text-secondary-600 dark:text-secondary-400">
          Welcome back! Here's an overview of your restaurant management system.
        </p>
      </div>
      
      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-secondary-100 dark:bg-secondary-800 p-3 rounded-lg">
                  {stat.icon}
                </div>
                <div>
                  <span className={`text-sm font-medium flex items-center ${
                    stat.isIncrease 
                      ? 'text-success-600 dark:text-success-400' 
                      : 'text-error-600 dark:text-error-400'
                  }`}>
                    {stat.isIncrease ? (
                      <ArrowUp size={16} className="mr-1" />
                    ) : (
                      <ArrowDown size={16} className="mr-1" />
                    )}
                    {stat.change}
                  </span>
                </div>
              </div>
              <h3 className="text-3xl font-semibold text-secondary-900 dark:text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                {stat.title}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Recent reservations */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white">
            Recent Reservations
          </h3>
          <a href="#" className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline">
            View All
          </a>
        </div>
        
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-secondary-50 dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                    Restaurant
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                    Party Size
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">
                {recentReservations.map((reservation) => (
                  <tr key={reservation.id} className="hover:bg-secondary-50 dark:hover:bg-secondary-800/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white">
                      {reservation.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-400">
                      {reservation.customerName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-400">
                      {reservation.restaurantName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-400">
                      {new Date(reservation.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })} at {reservation.time}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-400">
                      {reservation.partySize} {reservation.partySize === 1 ? 'person' : 'people'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        reservation.status === 'confirmed' 
                          ? 'bg-success-100 text-success-800 dark:bg-success-900/30 dark:text-success-400'
                          : reservation.status === 'pending' 
                          ? 'bg-warning-100 text-warning-800 dark:bg-warning-900/30 dark:text-warning-400'
                          : reservation.status === 'cancelled' 
                          ? 'bg-error-100 text-error-800 dark:bg-error-900/30 dark:text-error-400'
                          : 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/30 dark:text-secondary-400'
                      }`}>
                        {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      
      {/* Popular Restaurants */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white">
            Popular Restaurants
          </h3>
          <a href="#" className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline">
            View All
          </a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((index) => (
            <Card key={index} hoverable>
              <div className="relative h-40 overflow-hidden rounded-t-xl">
                <img
                  src={`https://images.pexels.com/photos/${index === 1 ? '67468' : index === 2 ? '2098085' : '1579739'}/pexels-photo-${index === 1 ? '67468' : index === 2 ? '2098085' : '1579739'}.jpeg`}
                  alt="Restaurant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-3 left-3 text-white font-medium">
                  {index === 1 ? 'Trattoria Bella Italia' : index === 2 ? 'Sakura Japanese Grill' : 'Le Petit Bistro'}
                </div>
              </div>
              <CardContent>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <span className="text-primary-600 dark:text-primary-400 font-medium mr-1">
                      {index === 1 ? '4.7' : index === 2 ? '4.8' : '4.6'}
                    </span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg 
                          key={star} 
                          className={`w-4 h-4 ${
                            star <= Math.floor(index === 1 ? 4.7 : index === 2 ? 4.8 : 4.6)
                              ? 'text-primary-500 fill-primary-500'
                              : star - Math.floor(index === 1 ? 4.7 : index === 2 ? 4.8 : 4.6) < 1
                              ? 'text-primary-500 fill-primary-500'
                              : 'text-secondary-300 dark:text-secondary-600'
                          }`}
                          xmlns="http://www.w3.org/2000/svg" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <span className="text-secondary-600 dark:text-secondary-400 text-sm">
                    {index === 1 ? '156' : index === 2 ? '103' : '87'} reservations
                  </span>
                </div>
                <div className="flex justify-between mt-3">
                  <span className="text-secondary-600 dark:text-secondary-400 text-sm">
                    {index === 1 ? 'Italian, Mediterranean' : index === 2 ? 'Japanese, Sushi' : 'French, European'}
                  </span>
                  <span className="text-secondary-600 dark:text-secondary-400 text-sm">
                    {index === 1 ? 'New York' : index === 2 ? 'San Francisco' : 'Chicago'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;