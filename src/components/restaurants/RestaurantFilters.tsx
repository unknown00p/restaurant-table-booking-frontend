import React, { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/CustomSelect";
import {
  Search,
  Calendar,
  Users,
  MapPin,
  Clock,
  Filter,
  X,
} from "lucide-react";
import { cities, cuisineTypes } from "../../utils/mock-data";
import { SearchFilters } from "../../types";

interface RestaurantFiltersProps {
  initialFilters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
}

const RestaurantFilters: React.FC<RestaurantFiltersProps> = ({
  initialFilters,
  onFilterChange,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localFilters, setLocalFilters] =
    useState<SearchFilters>(initialFilters);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setLocalFilters((prev) => {
      const updatedFilters = { ...prev, [name]: value };
      return updatedFilters;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange(localFilters);
  };

  const handleReset = () => {
    const resetFilters: SearchFilters = {
      city: undefined,
      date: undefined,
      time: undefined,
      partySize: undefined,
      cuisineType: undefined,
      priceLevel: undefined,
    };

    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  // Generate time options (30 min intervals from 9am to 11pm)
  const generateTimeOptions = () => {
    const options = [];

    // Add empty option first
    options.push({ value: "", label: "Any Time" });

    for (let hour = 9; hour <= 23; hour++) {
      for (let minute of [0, 30]) {
        if (hour === 23 && minute === 30) continue; // Skip 23:30

        const period = hour >= 12 ? "PM" : "AM";
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        const displayMinute = minute === 0 ? "00" : minute;

        const label = `${displayHour}:${displayMinute} ${period}`;
        const value = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;

        options.push({ value, label });
      }
    }
    return options;
  };

  // Generate party size options (1-20)
  const generatePartySizeOptions = () => {
    const options = [{ value: "", label: "Any Size" }];

    for (let i = 1; i <= 20; i++) {
      options.push({
        value: i.toString(),
        label: i === 1 ? "1 person" : `${i} people`,
      });
    }

    return options;
  };

  // Format today's date for min date attribute
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-md p-5 mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row md:items-end gap-4 mb-4">
          <Select
            name="city"
            label="Location"
            value={localFilters.city || ""}
            onChange={handleChange}
            options={[
              { value: "", label: "Any City" },
              ...cities.map((city) => ({ value: city, label: city })),
            ]}
            leftIcon={<MapPin size={18} />}
            className="md:w-40 lg:w-48"
          />

          <Input
            type="date"
            name="date"
            label="Date"
            min={today}
            value={localFilters.date || ""}
            onChange={handleChange}
            leftIcon={<Calendar size={18} />}
            className="md:w-40"
          />

          <Select
            name="time"
            label="Time"
            value={localFilters.time || ""}
            onChange={handleChange}
            options={generateTimeOptions()}
            leftIcon={<Clock size={18} />}
            className="md:w-40"
          />

          <Select
            name="partySize"
            label="Party Size"
            value={localFilters.partySize?.toString() || ""}
            onChange={handleChange}
            options={generatePartySizeOptions()}
            leftIcon={<Users size={18} />}
            className="md:w-40"
          />

          <Button
            type="button"
            variant="outline"
            size="md"
            leftIcon={isExpanded ? <X size={16} /> : <Filter size={16} />}
            onClick={() => setIsExpanded(!isExpanded)}
            className="md:ml-auto"
          >
            {isExpanded ? "Less Filters" : "More Filters"}
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            leftIcon={<Search size={18} />}
          >
            Search
          </Button>
        </div>

        {isExpanded && (
          <div className="pt-4 border-t border-secondary-200 dark:border-secondary-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Cuisine Types
              </h4>
              <div className="flex flex-wrap gap-2">
                {cuisineTypes.slice(0, 8).map((cuisine) => (
                  <label
                    key={cuisine}
                    className="inline-flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      name="cuisineType"
                      value={cuisine}
                      // checked={localFilters.cuisineType?.includes(cuisine) || false}
                      onChange={() => {}}
                    />
                    <span className="px-3 py-1 text-sm rounded-full bg-secondary-100 text-secondary-800 peer-checked:bg-primary-100 peer-checked:text-primary-800 dark:bg-secondary-700 dark:text-secondary-200 dark:peer-checked:bg-primary-900 dark:peer-checked:text-primary-100 transition-colors">
                      {cuisine}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Price Level
              </h4>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((level) => (
                  <label
                    key={level}
                    className="inline-flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      name="priceLevel"
                      value={level}
                      // checked={localFilters.priceLevel?.includes(level) || false}
                      onChange={() => {}}
                    />
                    <span className="px-3 py-1 text-sm rounded-full bg-secondary-100 text-secondary-800 peer-checked:bg-primary-100 peer-checked:text-primary-800 dark:bg-secondary-700 dark:text-secondary-200 dark:peer-checked:bg-primary-900 dark:peer-checked:text-primary-100 transition-colors">
                      {"$".repeat(level)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2 md:col-span-1 flex justify-end items-center">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
              >
                Reset All Filters
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default RestaurantFilters;
