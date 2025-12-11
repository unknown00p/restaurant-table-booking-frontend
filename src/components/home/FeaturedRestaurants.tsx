import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../ui/Card";
import { restaurants } from "../../utils/mock-data";
import { Star, MapPin } from "lucide-react";

const FeaturedRestaurants: React.FC = () => {
  return (
    <section className="py-16 bg-white dark:bg-secondary-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-secondary-900 dark:text-white mb-4">
            Featured Restaurants
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Discover hand-picked restaurants with exceptional cuisine and
            ambiance, perfect for your next dining experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((restaurant) => (
            <Link key={restaurant.id} to={`/restaurants/${restaurant.id}`}>
              <Card
                hoverable
                className="h-full transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="relative h-48 overflow-hidden rounded-t-xl">
                  <img
                    loading="lazy"
                    src={restaurant.images[0]}
                    alt={restaurant.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <div className="flex items-center space-x-1 text-white">
                      <Star
                        size={16}
                        className="text-primary-400 fill-primary-400"
                      />
                      <span className="font-medium">
                        {restaurant.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-200 px-2 py-1 rounded-full text-xs font-medium">
                    {"$".repeat(restaurant.priceLevel)}
                  </div>
                </div>
                <CardContent>
                  <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white mb-1">
                    {restaurant.name}
                  </h3>
                  <div className="flex items-center text-sm text-secondary-600 dark:text-secondary-400 mb-2">
                    <MapPin size={14} className="mr-1" />
                    <span>{restaurant.address.city}</span>
                    <span className="mx-2">•</span>
                    <span>{restaurant.cuisineType.join(", ")}</span>
                  </div>
                  <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                    {restaurant.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["19:00", "19:30", "20:00", "20:30"].map((time) => (
                      <span
                        key={time}
                        className="px-3 py-1 text-sm bg-secondary-100 dark:bg-secondary-800 text-secondary-800 dark:text-secondary-200 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-800 dark:hover:text-primary-200 transition-colors"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/restaurants"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
          >
            View All Restaurants
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;
