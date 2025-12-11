import React from 'react';
import { MenuItem } from '../../types';

interface MenuHighlightsProps {
  items: MenuItem[];
}

const MenuHighlights: React.FC<MenuHighlightsProps> = ({ items }) => {
  // Group items by category
  const itemsByCategory = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const formatPrice = (price: number) => {
    return price.toFixed(2);
  };

  return (
    <div>
      <h3 className="text-2xl font-serif font-semibold text-secondary-900 dark:text-white mb-6">
        Menu Highlights
      </h3>
      
      <div className="space-y-8">
        {Object.entries(itemsByCategory).map(([category, categoryItems]) => (
          <div key={category}>
            <h4 className="text-lg font-serif font-medium text-secondary-800 dark:text-secondary-200 mb-4 pb-2 border-b border-secondary-200 dark:border-secondary-700">
              {category}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categoryItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex space-x-4"
                >
                  {item.image && (
                    <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-md">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h5 className="font-medium text-secondary-900 dark:text-white">
                        {item.name}
                        {item.isSpecial && (
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                            Special
                          </span>
                        )}
                      </h5>
                      <span className="text-primary-600 dark:text-primary-400 font-medium">
                        ${formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-secondary-600 dark:text-secondary-400 text-sm">
          This is just a preview of our menu. Please ask your server for the complete offering.
        </p>
      </div>
    </div>
  );
};

export default MenuHighlights;