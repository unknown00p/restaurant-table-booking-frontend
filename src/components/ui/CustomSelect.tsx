import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../utils/cn";
import { ChevronDown } from "lucide-react";

export interface SelectProps {
  label?: string;
  helperText?: string;
  error?: string;
  options: {
    value: string;
    label: string;
  }[];
  leftIcon?: React.ReactNode;
  fullWidth?: boolean;
  mainValue?: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement> | { target: { name: string; value: string } }) => void;
  name: string;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  helperText,
  error,
  options,
  leftIcon,
  fullWidth = false,
  mainValue,
  onChange,
  name,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLabel = options.find(opt => opt.value === mainValue)?.label || "Select...";

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value: string) => {
    onChange({ target: { name, value } });
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative", fullWidth ? "w-full" : "")}>
      {label && (
        <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
          {label}
        </label>
      )}
      <button
        type="button"
        className={cn(
          "w-full text-left bg-white dark:bg-secondary-800 border border-secondary-300 dark:border-secondary-700 rounded-lg shadow-sm px-4 py-2 flex items-center justify-between",
          "focus:outline-none focus:ring-2 focus:ring-primary-500",
          error ? "border-error-500 focus:ring-error-500" : "",
          className
        )}
        onClick={() => setOpen(prev => !prev)}
      >
        <div className="flex items-center gap-2">
          {leftIcon}
          <span>{selectedLabel}</span>
        </div>
        <ChevronDown size={16} className="text-secondary-500" />
      </button>

      {open && (
        <ul className="absolute z-10 mt-1 w-full bg-white dark:bg-secondary-800 border border-secondary-300 dark:border-secondary-700 rounded-md shadow-lg max-h-60 overflow-auto">
          {options.map(option => (
            <li
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-secondary-700 cursor-pointer"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {(helperText || error) && (
        <p className={cn("mt-1 text-sm", error ? "text-error-500" : "text-secondary-500 dark:text-secondary-400")}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};
