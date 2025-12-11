import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "../components/layout/Layout";
import RestaurantCard from "../components/restaurants/RestaurantCard";
import { SearchFilters, Restaurant } from "../types";
import SearchBar from "../components/home/SearchSection";
import { searchRestaurant } from "../api/restaurant.api";
import { useQuery } from "@tanstack/react-query";

const SearchedRestaurantsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  // Apply filters
  // const applyFilters = (filters: SearchFilters) => {
  //   // Start with all restaurants
  //   let filtered = [...allRestaurants];

  //   // Apply city filter
  //   if (filters.city) {
  //     filtered = filtered.filter(
  //       (restaurant) =>
  //         restaurant.address.city.toLowerCase() === filters.city!.toLowerCase()
  //     );
  //   }

  //   // Apply cuisine filter
  //   if (filters.cuisineType && filters.cuisineType.length > 0) {
  //     filtered = filtered.filter((restaurant) =>
  //       filters.cuisineType!.some((cuisine) =>
  //         restaurant.cuisineType.includes(cuisine)
  //       )
  //     );
  //   }

  //   // Apply price level filter
  //   if (filters.priceLevel && filters.priceLevel.length > 0) {
  //     filtered = filtered.filter((restaurant) =>
  //       filters.priceLevel!.includes(restaurant.priceLevel)
  //     );
  //   }

  //   // Update displayed restaurants
  //   setRestaurants(filtered);

  //   // Generate available slots for each restaurant
  //   const date = filters.date || new Date().toISOString().split("T")[0];
  //   const newSlots: Record<string, ReservationSlot[]> = {};

  //   // filtered.forEach(restaurant => {
  //   //   newSlots[restaurant.id] = generateAvailableSlots(date, restaurant.id);
  //   // });

  //   setAvailableSlots(newSlots);

  //   // Apply time filter on slots
  //   if (filters.time) {
  //     for (const restaurantId in newSlots) {
  //       newSlots[restaurantId] = newSlots[restaurantId].filter(
  //         (slot) => slot.time === filters.time
  //       );
  //     }
  //   }
  // };

  // Initialize on mount and when search params change
  // useEffect(() => {
  //   setLoading(true);
  //   applyFilters(initialFilters);
  //   setLoading(false);
  // }, [searchParams]);

  // useEffect(() => {
  //   async function searchFunc() {
  //     const date = searchParams.get("date");
  //     const time = searchParams.get("time");
  //     const partySize = searchParams.get("partySize");
  //     const query = searchParams.get("query");

  //     const res = await searchRestaurant({
  //       people: Number(partySize),
  //       reservationDate: date,
  //       reservationTime: time,
  //       searchInput: query,
  //     });

  //     console.log("res", res);
  //   }

  //   searchFunc();
  // }, []);

  const date = searchParams.get("date");
  const time = searchParams.get("time");
  const partySize = searchParams.get("partySize");
  const query = searchParams.get("query");
  const searchQueryKey = ["searchKey", date, time, partySize, query];

  const { data, isLoading, error } = useQuery({
    queryKey: searchQueryKey,
    queryFn: async () => {
      return await searchRestaurant({
        people: Number(partySize),
        reservationDate: date,
        reservationTime: time,
        searchInput: query,
      });
    },
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    staleTime: Infinity,
    retry: false,
  });

  const resData = data?.data.data;
  return (
    <Layout>
      {/* Page header */}
      <div className="bg-secondary-50 dark:bg-secondary-900 pt-24 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-serif font-bold text-secondary-900 dark:text-white mb-2">
            Find Your Perfect Dining Experience
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl">
            Browse restaurants, view menus, and book tables at the best
            restaurants near you.
          </p>
        </div>
      </div>

      {/* Filters and results */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SearchBar />

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
          </div>
        ) : resData?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 pt-5 lg:grid-cols-3 gap-6 py-10">
            {resData?.map((restaurant: Restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                params={{ date, partySize, query, diningDuration: restaurant.diningDuration }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-medium text-secondary-900 dark:text-white mb-2">
              No restaurants found
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400">
              Try adjusting your filters or search criteria.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default SearchedRestaurantsPage;
