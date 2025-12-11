import React from 'react';
import { Restaurant } from '../../types';
import { MapPin, Phone, Mail, Globe, Clock, DollarSign, Star } from 'lucide-react';

interface RestaurantInfoProps {
  restaurant: Restaurant;
}

const RestaurantInfo: React.FC<RestaurantInfoProps> = ({ restaurant }) => {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-serif font-bold text-secondary-900 dark:text-white mb-2">
          {restaurant.name}
        </h2>
        
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <div className="flex items-center text-secondary-600 dark:text-secondary-400">
            <MapPin size={16} className="mr-1" />
            <span>
              {restaurant.location.area}, {restaurant.location.city}
            </span>
          </div>
          
          <div className="flex items-center">
            <span className="flex items-center text-primary-600 dark:text-primary-400">
              <Star size={16} className="mr-1 fill-primary-500" />
              {/* <span className="font-medium">{restaurant.resRating.map((rating)=> rating.averageRating)}</span> */}
            </span>
          </div>
          
          <div className="flex items-center text-secondary-600 dark:text-secondary-400">
            <span className="text-secondary-800 dark:text-secondary-200">
              <DollarSign size={16} className="inline mr-1" />
              {/* {"$".repeat(restaurant.priceLevel)} */}
            </span>
          </div>
          
          <div className="text-secondary-600 dark:text-secondary-400">
            {restaurant.cuisines.join(', ')}
          </div>
        </div>
      </div>
      
      <div className="mb-6">
        <p className="text-secondary-700 dark:text-secondary-300">
          {restaurant.description}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-3">
            Contact Information
          </h3>
          
          <ul className="space-y-2 text-secondary-600 dark:text-secondary-400">
            <li className="flex items-center">
              <Phone size={16} className="mr-2 text-primary-600 dark:text-primary-400" />
              {/* <a href={`tel:${restaurant.contactInfo.phone}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                {restaurant.contactInfo.phone}
              </a> */}
            </li>
            
            <li className="flex items-center">
              <Mail size={16} className="mr-2 text-primary-600 dark:text-primary-400" />
              {/* <a href={`mailto:${restaurant.contactInfo.email}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                {restaurant.contactInfo.email}
              </a> */}
            </li>
            
            {/* {restaurant.contactInfo.website && (
              <li className="flex items-center">
                <Globe size={16} className="mr-2 text-primary-600 dark:text-primary-400" />
                <a 
                  href={restaurant.contactInfo.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {restaurant.contactInfo.website.replace(/^https?:\/\//, '')}
                </a>
              </li>
            )} */}
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-3">
            Opening Hours
          </h3>
          
          <ul className="space-y-2 text-secondary-600 dark:text-secondary-400">
            {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((day) => {
              const dayHours = restaurant.openingHours[day as keyof typeof restaurant.openingHours];
              const capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1);
              
              return (
                <li key={day} className="flex items-center">
                  <Clock size={16} className="mr-2 text-primary-600 dark:text-primary-400" />
                  <span className="w-24">{capitalizedDay}:</span>
                  <span>
                    {/* {dayHours.length === 0 
                      ? 'Closed' 
                      : dayHours.map((timeRange, index) => (
                          <span key={index}>
                            {index > 0 && ', '}
                            {timeRange.from} - {timeRange.to}
                          </span>
                        ))
                    } */}
                    {restaurant.openingHours} - {restaurant.closTime}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RestaurantInfo;