import React from 'react';
import { Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  withText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  className,
  withText = true 
}) => {
  const sizeMap = {
    sm: { icon: 20, text: 'text-lg' },
    md: { icon: 24, text: 'text-xl' },
    lg: { icon: 32, text: 'text-2xl' },
  };

  return (
    <Link 
      to="/" 
      className={cn(
        "flex items-center space-x-2 text-primary-600 dark:text-primary-400 transition-colors",
        className
      )}
    >
      <Utensils 
        size={sizeMap[size].icon} 
        className="text-primary-600 dark:text-primary-400"
      />
      {withText && (
        <span className={cn(
          "font-serif font-bold tracking-tight",
          sizeMap[size].text
        )}>
          TableTaste
        </span>
      )}
    </Link>
  );
};