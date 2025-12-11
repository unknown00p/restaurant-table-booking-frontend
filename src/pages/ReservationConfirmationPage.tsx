import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/layout/Layout";
import { Button } from "../components/ui/Button";
import { CheckCircle, Calendar, MapPin, Clock, Users } from "lucide-react";
import { restaurants as allRestaurants } from "../utils/mock-data";
import { Restaurant } from "../types";

const ReservationConfirmationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);

  const restaurantId = searchParams.get("restaurantId");

  // Generate a random confirmation code
  const confirmationCode = `TB${Math.floor(10000 + Math.random() * 90000)}`;

  useEffect(() => {
    if (restaurantId) {
      const fetchedRestaurant =
        allRestaurants.find((r) => r.id === restaurantId) || null;
      setRestaurant(fetchedRestaurant);
    }
  }, [restaurantId]);

  if (!restaurant) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
            Reservation Not Found
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400">
            We couldn't find the details for your reservation.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-secondary-50 dark:bg-secondary-900 pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6 sm:p-10">
                <div className="flex flex-col items-center text-center mb-8">
                  <div className="w-16 h-16 flex items-center justify-center rounded-full bg-success-100 dark:bg-success-900 mb-4">
                    <CheckCircle
                      size={32}
                      className="text-success-600 dark:text-success-400"
                    />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-secondary-900 dark:text-white mb-2">
                    Reservation Confirmed!
                  </h1>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    Your table at {restaurant.name} has been reserved.
                  </p>
                </div>

                <div className="bg-secondary-50 dark:bg-secondary-900/50 rounded-lg p-6 mb-8">
                  <h2 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
                    Reservation Details
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <Calendar className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                          Date & Time
                        </h3>
                        <p className="text-secondary-900 dark:text-white">
                          Friday, June 9, 2023 at 7:30 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                          Restaurant
                        </h3>
                        <p className="text-secondary-900 dark:text-white">
                          {restaurant.name}
                        </p>
                        <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                          {/* {restaurant.address.street}, {restaurant.address.city}, {restaurant.address.state} {restaurant.address.postalCode} */}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Users className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                          Party Size
                        </h3>
                        <p className="text-secondary-900 dark:text-white">
                          2 people
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Clock className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                          Confirmation Code
                        </h3>
                        <p className="text-secondary-900 dark:text-white font-mono">
                          {confirmationCode}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center space-y-4">
                  <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                    A confirmation email has been sent to your email address. If
                    you need to make changes or cancel your reservation, please
                    contact the restaurant directly.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/">
                      <Button variant="outline" size="md">
                        Return to Home
                      </Button>
                    </Link>
                    <Link to="/restaurants">
                      <Button variant="primary" size="md">
                        Browse More Restaurants
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ReservationConfirmationPage;
