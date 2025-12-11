import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SearchedRestaurantsPage from "./pages/SearchedRestaurantsPage";
import RestaurantDetailPage from "./pages/RestaurantDetailPage";
import ReservationConfirmationPage from "./pages/ReservationConfirmationPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import { getCurrentUser } from "./api/auth.api";
import { useQuery } from "@tanstack/react-query";
import { Utensils } from "lucide-react";
import { useThemeStore } from "./zustand/ThemeContext";
import { useCurrentUser } from "./zustand/currentUser";
import { ProtectedRoute, AdminsProtectedRoute } from "./utils/ProtectedRoutes";
import OtpConfirmation from "./components/auth/OtpConfirmation";
import SelectDineLocation from "./pages/SelectDineLocation";
import Booking from "./pages/Booking";
import AddRestaurant from "./pages/AddRestaurant";
import Restaurants from "./pages/Restaurants";
import Signin from "./components/auth/SignIn";
import SignUp from "./components/auth/SIgnUp";

function App() {
  const initializeTheme = useThemeStore((state) => state.initializeTheme);
  const setUserData = useCurrentUser((state) => state.setUserData);
  const setIsLoading = useCurrentUser((state) => state.setLoading);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  const { isLoading, data, isError } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    staleTime: Infinity,
    retry: false,
  });

  useEffect(() => {
    if (data?.data?.data) {
      setUserData(data.data.data);
      setIsLoading(false)
    }
  }, [data, setUserData]);

  if(isError){
    setIsLoading(false)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Utensils
          size={45}
          className="text-primary-600 dark:text-primary-400 p-16 rounded-full"
        />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/SearchedRestaurants" element={<SearchedRestaurantsPage />} />
        <Route path="/add-restaurant" element={<AddRestaurant />} />
        <Route path="/restaurants/:id" element={<RestaurantDetailPage />} />
        <Route element={<ProtectedRoute />}>
          <Route
            path="/reservation-confirmation"
            element={<ReservationConfirmationPage />}
          />
        </Route>
        <Route path="/booking/:restaurantId">
          <Route path="seating-option/" element={<SelectDineLocation />} />
          <Route element={<ProtectedRoute />}>
            <Route path="reserve" element={<Booking />} />
          </Route>
        </Route>
        <Route element={<AdminsProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Route>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/otp-confirmation/:userId" element={<OtpConfirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
