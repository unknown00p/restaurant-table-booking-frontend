import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "../components/ui/Card";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "../components/ui/Button";
import { Calendar, Clock, Users, X, Loader2 } from "lucide-react";
import { ReservationDetailsProps, Restaurant } from "../types/index";
import { useParams, useSearchParams, useLocation } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  reserveTableForBooking,
  unLockReservedTable,
  bookTable,
} from "../api/booking.api";
import Layout from "../components/layout/Layout";
import {
  getRatingOfRestaurant,
  getRestaurantById,
} from "../api/restaurant.api";
import { convertToAmPm } from "../utils/convertToAmPm";
import { toast } from "sonner";
// import FormControl from '@mui/material/FormControl'
// import FormLabel from '@mui/material/FormLabel'
// import FormGroup from '@mui/material/FormGroup'
// import FormHelperText from '@mui/material/FormHelperText'

const FiveMinuteTimer = () => {
  const [timeLeft, setTimeLeft] = useState(300);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="text-white">
      {timeLeft > 0 ? (
        <>
          We're holding this table for you for{" "}
          <span className="text-blue-600 dark:text-blue-400">
            {formatTime(timeLeft)}
          </span>
        </>
      ) : (
        "Time's up!"
      )}
    </div>
  );
};

function convertMinutesToHours(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  const hourStr = hours > 0 ? `${hours} ${hours === 1 ? "hour" : "hours"}` : "";
  const minuteStr =
    remainingMinutes > 0
      ? `${remainingMinutes} ${remainingMinutes === 1 ? "minute" : "minutes"}`
      : "";

  if (hourStr && minuteStr) return `${hourStr} and ${minuteStr}`;
  return hourStr || minuteStr || "0 minutes";
}

const Booking = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const restaurantId = useParams()?.restaurantId ?? "";
  const tableId = searchParams.get("tableId") ?? "";
  const seatingLocation = searchParams.get("seatingLocation") ?? "";
  const date = searchParams.get("date") ?? "";
  const time = searchParams.get("time") ?? "";
  const partySize = searchParams.get("partySize") ?? "";
  const diningDuration = searchParams.get("diningDuration") ?? "";
  const QueryKey = [restaurantId, tableId];
  const [inputData, setInputData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialOccasion: "",
    accessibilityNeeds: "",
    specialRequests: "",
  });

  // const { data, isLoading } = useQuery({
  //   queryKey: ["reserveTableForBooking", QueryKey],
  //   queryFn: async () =>
  //     await reserveTableForBooking({
  //       restaurantId: String(restaurantId),
  //       tableId,
  //     }),
  //   refetchOnWindowFocus: false,
  //   refetchOnMount: true,
  //   staleTime: Infinity,
  //   retry: false,
  // });

  const reservTableMutation = useMutation({
    mutationKey: ["reserveTableForBooking", QueryKey],
    mutationFn: () =>
      reserveTableForBooking({
        restaurantId: String(restaurantId),
        tableId,
      }),
  });

  const ratingMutation = useMutation({
    mutationKey: ["ratingOfRes", restaurantId],
    mutationFn: () =>
      getRatingOfRestaurant({
        restaurantId: String(restaurantId),
      }),
    onSuccess: (data) => {
      console.log("");
    },
  });

  useEffect(() => {
    reservTableMutation.mutate();
    ratingMutation.mutate();
  }, []);

  const { data: ResData, isLoading: ResIsLoading } = useQuery({
    queryKey: ["getRestaurantById", restaurantId],
    queryFn: async () =>
      await getRestaurantById({
        restaurantId: String(restaurantId),
      }),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    staleTime: Infinity,
    retry: false,
  });

  const restaurantData: Restaurant = ResData?.data.data;

  const mutation = useMutation({
    mutationFn: bookTable,
    onSuccess: () => {
      toast("Table booked successfully", {
        description: `${date} at ${convertToAmPm(time)}`,
        style: {
          backgroundColor: "#15803d",
          color: "white",
        },
        action: {
          label: <X />,
          onClick: () => console.log("Undo"),
        },
        duration: 4000,
      });
    },

    onError: (error) => {

      toast(error?.response.data.message, {
        style: {
          backgroundColor: "#fc2803",
          color: "white",
        },
        action: {
          label: <X />,
          onClick: () => console.log("Undo"),
        },
        duration: 4000,
      });
    },
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    mutation.mutate({
      partySize: Number(partySize),
      tableId,
      reservationDate: date,
      reservationTime: time,
      restaurantId,
      firstName: inputData.firstName,
      lastName: inputData.lastName,
      email: inputData.email,
      phone: Number(inputData.phone),
      SpecialOccasion: inputData.specialOccasion,
      AccessibilityNeeds: inputData.accessibilityNeeds,
    });
  }

  return (
    <Layout>
      <div className="mx-4 relative border rounded-xl p-6 mt-32 mb-10 shadow-md bg-white dark:bg-secondary-950">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          You're almost done!
        </h2>

        <div className="md:flex gap-10">
          <div className="md:w-2/3">
            <div className="mb-6 space-y-2">
              <img
                src={restaurantData?.mainImage}
                alt="Restaurant"
                className="rounded-md w-full h-48 object-fill"
              />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                {/* Hardcoded value - will be dynamic */}
                {restaurantData?.name}
              </h3>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {/* Hardcoded values - will be dynamic */}
                <p className="font-bold">
                  {date} • {convertToAmPm(time)} •{" "}
                  {Number(partySize) == 1
                    ? partySize + " Person"
                    : partySize + " Peoples"}{" "}
                  ({seatingLocation})
                </p>
                <p className="mt-1">
                  {restaurantData?.location.area},{" "}
                  {restaurantData?.location.city}
                  {/* NY 10001 */}
                </p>
                <p className="mt-1">
                  • {restaurantData?.mainCuisine.name} • ⭐ 4.7
                  (542 reviews)
                </p>
              </div>
              <div className="text-sm mt-1">
                <FiveMinuteTimer />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Contact Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    onChange={(e) =>
                      setInputData({ ...inputData, firstName: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    onChange={(e) =>
                      setInputData({ ...inputData, lastName: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    onChange={(e) =>
                      setInputData({ ...inputData, email: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    onChange={(e) =>
                      setInputData({ ...inputData, phone: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="occasion"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Special Occasion (optional)
                  </label>
                  <select
                    id="occasion"
                    value={inputData.specialOccasion}
                    className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                    onChange={(e) =>
                      setInputData({
                        ...inputData,
                        specialOccasion: e.target.value,
                      })
                    }
                  >
                    <option value="">None</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="engagement">Engagement</option>
                    <option value="business">Business Dinner</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="accessibility"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Accessibility Needs (optional)
                  </label>
                  <select
                    id="accessibility"
                    value={inputData.accessibilityNeeds}
                    onChange={(e) =>
                      setInputData({
                        ...inputData,
                        accessibilityNeeds: e.target.value,
                      })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">None</option>
                    <option value="wheelchair">Wheelchair Access</option>
                    <option value="booth">Booth Seating Requested</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="specialRequests"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Special Requests (optional)
                </label>
                <textarea
                  id="specialRequests"
                  onChange={(e) =>
                    setInputData({
                      ...inputData,
                      specialRequests: e.target.value,
                    })
                  }
                  className="w-full border p-2 rounded bg-white dark:bg-gray-800 dark:text-white"
                  placeholder="Allergies, high chairs, etc."
                  rows={3}
                />
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1 mr-2"
                  required
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-gray-500 dark:text-gray-400"
                >
                  I agree to receive booking confirmation and updates via email
                  and text. By completing this reservation, I agree to
                  TableTaste's Terms of Use and Privacy Policy. Cancellation
                  must be made at least 24 hours in advance.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#ea580c] hover:bg-[#cb662f] text-white p-3 rounded font-medium"
              >
                {mutation.isPending ? (
                  <Loader2 className="h-6 w-6 animate-spin text-gray-600" />
                ) : (
                  "Complete Reservation"
                )}
              </button>
            </form>
          </div>

          <div className="md:w-1/3 bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border dark:border-gray-700 h-fit mt-6 lg:mt-0">
            <div className="mb-4">
              <h1 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Booking Summary
              </h1>
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                <div className="flex justify-between">
                  <span>Date & Time:</span>
                  <span>
                    {date}, at {convertToAmPm(time)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Guests:</span>
                  <span>
                    {Number(partySize) == 1
                      ? partySize + " Person"
                      : partySize + " Peoples"}{" "}
                    ({seatingLocation})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Dining Duration:</span>
                  <span>{convertMinutesToHours(Number(diningDuration))}</span>
                </div>
                {/* <div className="pt-2 border-t mt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Estimated Total:</span>
                    <span>₹{restaurantData?.perPersonPrice.price * Number(partySize)}</span>
                  </div>
                  <p className="text-xs mt-1">
                    * ₹{restaurantData?.perPersonPrice.price} per person dining price
                  </p>
                </div> */}
              </div>
            </div>

            <div>
              <h1 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Restaurant Policies
              </h1>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2 list-disc pl-5">
                {restaurantData?.policies.map((policy, index) => (
                  <li key={index}>{policy}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
    </Layout>
  );
};

export default Booking;

{
  /* <div className="mx-4 border rounded-xl p-6 mt-32 mb-10 shadow-md bg-white dark:bg-secondary-950">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          You're almost done!
        </h2>

        <div className="md:flex gap-10">
          <div>
            <div className="mb-2 space-y-2">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuzdhPGMDqTMp3WL5eudAnGdLvc9aO9yhukA&s"
                alt=""
                className="rounded-md w-full"
              />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                {restaurantData?.name}
              </h3>
              <p className="text-sm text-gray-600 font-bold dark:text-gray-300">
                {date} • {convertToAmPm(time)} •{" "}
                {partySize == "1"
                  ? partySize + " people"
                  : partySize + " peoples"}{" "}
                ({seatingLocation})
              </p>
              <div className="text-sm mt-1">
                <FiveMinuteTimer />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="flex gap-2"></div>
              <button
                type="submit"
                className="w-full bg-[#ea580c] hover:bg-[#cb662f] text-white p-3 rounded font-medium"
              >
                Complete reservation
              </button>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                By clicking “Complete reservation” you agree to the TableTaste
                Terms of Use and Privacy Policy.
              </p>
            </form>
          </div>

          <div className="md:w-1/3 bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border dark:border-gray-700 h-fit mt-6 lg:mt-0">
            <h1 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              A note from the restaurant
            </h1>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis
              odit iste, laboriosam possimus cum harum hic blanditiis cupiditate
              sit necessitatibus modi minima dolore perspiciatis eligendi ad
              alias nostrum voluptate iusto? Itaque quae sint, veniam quis,
              saepe, ratione deserunt temporibus asperiores recusandae quod sunt
              reprehenderit minima fugiat qui corporis aliquid repudiandae
              aperiam. Neque assumenda magnam odit sint! Quidem sint repellendus
              minima ut, asperiores accusamus ea. Labore, culpa ducimus! Dicta
              temporibus amet quo autem atque fugiat cupiditate.
            </p>
          </div>
        </div>
      </div> */
}
