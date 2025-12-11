import SearchBar from "@/components/home/SearchSection";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { convertToAmPm } from "@/utils/convertToAmPm";
import { MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

// If you use a theme context/provider in App.tsx (e.g., from shadcn/ui or your own ThemeProvider),
// make sure this page is wrapped by it in your app's layout/root/app.tsx.

const restaurants = [
  {
    id: 1,
    name: "The Italian Place",
    mainCuisine: { name: "Italian" },
    location: { city: "Downtown" },
    mainImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    description:
      "Authentic Italian cuisine in the heart of downtown. Enjoy pasta, pizza, and more in a cozy atmosphere.",
    availableSlots: [{ time: "18:00" }, { time: "18:30" }, { time: "19:00" }],
    // resRating: [{ averageRating: 4.7 }]
  },
  {
    id: 2,
    name: "Sushi World",
    mainCuisine: { name: "Japanese" },
    location: { city: "Uptown" },
    mainImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80",
    description:
      "Fresh sushi, sashimi, and rolls made to order. Experience the taste of Japan in Uptown.",
    availableSlots: [{ time: "17:30" }, { time: "18:00" }, { time: "18:45" }],
    // resRating: [{ averageRating: 4.5 }]
  },
  {
    id: 3,
    name: "Burger Hub",
    mainCuisine: { name: "American" },
    location: { city: "Midtown" },
    mainImage:
      "https://images.unsplash.com/photo-1555992336-03a23c16b5be?auto=format&fit=crop&w=400&q=80",
    description:
      "Classic and gourmet burgers, fries, and shakes. A favorite Midtown spot for all ages.",
    availableSlots: [{ time: "17:00" }, { time: "17:30" }, { time: "18:00" }],
    // resRating: [{ averageRating: 4.3 }]
  },
];

function Restaurants() {
  return (
    <>
    <Navbar />
    <div className="flex justify-center items-center p-4 mt-16">
      <SearchBar />
    </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 p-4">
        {restaurants.map((restaurant) => (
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
                    <Star
                      size={16}
                      className="text-primary-400 fill-primary-400"
                    />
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
                      to={`/booking/${restaurant.id}`}
                      //  to={`/booking/${restaurant.id}/seating-option/?date=${params.date}&time=${slot.time}&partySize=${params.partySize}&diningDuration=${params.diningDuration}`}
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
        ))}
      </div>
    </>
  );
}
export default Restaurants;
