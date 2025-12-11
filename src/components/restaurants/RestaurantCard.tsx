import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../ui/Card";
import { Restaurant } from "../../types";
import { Star, MapPin } from "lucide-react";
import { convertToAmPm } from "../../utils/convertToAmPm";

interface RestaurantCardProps {
  restaurant: Restaurant;
  params: {
    date: string | null;
    partySize: string | null;
    query: string | null;
    diningDuration: number | null
  };
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  params,
}) => {

  return (
    <Card
      hoverable
      className="h-full transition-all duration-300 hover:scale-[1.02]"
    >
      <Link to={`/restaurants/${restaurant.id}`}>
        <div className="relative h-48 overflow-hidden rounded-t-xl">
          <img
            src={restaurant.mainImage}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <div className="flex items-center space-x-1 text-white">
              <Star size={16} className="text-primary-400 fill-primary-400" />
              <span className="font-medium">
                {/* {restaurant?.resRating?.map((rating) => rating.averageRating)} */}
              </span>
            </div>
          </div>
          {/* <div className="absolute top-3 right-3 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-200 px-2 py-1 rounded-full text-xs font-medium">
            {"$"}
          </div> */}
        </div>
      </Link>

      <CardContent>
        <Link to={`/restaurants/${restaurant.id}`}>
          <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white mb-1">
            {restaurant.name}
          </h3>
        </Link>
        <div className="flex items-center text-sm text-secondary-600 dark:text-secondary-400 mb-2">
          <MapPin size={14} className="mr-1" />
          <span>{restaurant.location.city}</span>
          <span className="mx-2">•</span>
          <span>{restaurant.mainCuisine.name}</span>
        </div>
        <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
          {restaurant.description}
        </p>

        {restaurant?.availableSlots.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {restaurant?.availableSlots.map((slot, index) => (
              <Link
                key={index}
                to={`/booking/${restaurant.id}/seating-option/?date=${params.date}&time=${slot.time}&partySize=${params.partySize}&diningDuration=${params.diningDuration}`}
                className="px-3 py-1 text-sm rounded-full bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 transition-colors"
              >
                {convertToAmPm(slot.time)}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-secondary-500 dark:text-secondary-500 italic">
            No available slots
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default RestaurantCard;
