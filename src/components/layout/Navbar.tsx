import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useCurrentUser } from "@/zustand/currentUser";
import { useThemeStore } from "@/zustand/ThemeContext";
import { Menu, X, Sun, Moon, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signout } from "@/api/auth.api";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useThemeStore();
  const userData = useCurrentUser((state) => state.userData);
  const setUserData = useCurrentUser((state) => state.setUserData);
  const location = useLocation();
  const navigate = useNavigate();
  
  // const { data: IpInfo } = useQuery({
  //   queryKey: ["user"],
  //   queryFn: async() => {
  //     const userIpInfo = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/external/IpInfo`);
  //     return userIpInfo.data;
  //   },
  //   refetchOnWindowFocus: false,
  // });

  // console.log('IpInfo',IpInfo)

  const [paramsData, setParamsData] = useState({
    date: new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    }),
    time: "7:00 PM",
    partySize: 2,
    query: "hyderabad",
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  async function logoutFunc() {
    const res = await signout();

    if (res) {
      setUserData(null);
      navigate("/");
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-white dark:bg-secondary-900 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Logo size="md" />

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-secondary-700 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to={`/SearchedRestaurants?date=${paramsData.date}&time=${paramsData.time}&partySize=${paramsData.partySize}&query=${paramsData.query}`}
              className="text-secondary-700 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Restaurants
            </Link>
            <Link
              to="/about"
              className="text-secondary-700 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-secondary-700 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Right section with theme toggle and action buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {userData?.role == "admin" && (
              <Link to="/admin">
                {/* <Button variant="ghost" size="sm" leftIcon={<User size={16} />}> */}
                <Button variant="ghost" size="sm">
                  Admin
                </Button>
              </Link>
            )}

            {userData ? (
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <div className="bg-orange-500 p-2 rounded-full">
                    <User />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Billing</DropdownMenuItem>
                  <DropdownMenuItem>Team</DropdownMenuItem>
                  <DropdownMenuItem>Subscription</DropdownMenuItem>
                  {/* <Link to="/add-restaurant">
                    <DropdownMenuItem>Add Restaurant</DropdownMenuItem>
                  </Link> */}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logoutFunc}>
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/signup" className="w-full">
                <Button
                  className="py-2 dark:bg-orange-500"
                  variant="secondary"
                  size="sm"
                >
                  Sign up
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-secondary-700 dark:text-secondary-200 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-secondary-900 shadow-lg animate-slide-down">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block py-2 text-secondary-800 dark:text-secondary-100 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
            >
              Home
            </Link>
            <Link
              to={`/SearchedRestaurants?date=${paramsData.date}&time=${paramsData.time}&partySize=${paramsData.partySize}&query=${paramsData.query}`}
              className="block py-2 text-secondary-800 dark:text-secondary-100 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
            >
              Restaurants
            </Link>
            <Link
              to="/about"
              className="block py-2 text-secondary-800 dark:text-secondary-100 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block py-2 text-secondary-800 dark:text-secondary-100 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
            >
              Contact
            </Link>
            <div className="flex pt-3 space-x-3 border-t border-secondary-200 dark:border-secondary-700">
              {userData.role == "admin" && (
                <Link to="/admin" className="w-1/2">
                  <Button
                    variant="outline"
                    size="sm"
                    // leftIcon={<User size={16} />}
                    // fullWidth
                  >
                    Admin
                  </Button>
                </Link>
              )}
              {/* <Link to="/restaurants" className="w-1/2">
                <Button variant="primary" size="sm" fullWidth>
                  Book a Table
                </Button>
              </Link> */}
              {userData ? (
                <Link to="/restaurants" className="w-1/2">
                  <Button variant="default" size="sm">
                    Book a Table
                  </Button>
                </Link>
              ) : (
                <Link to="/signup" className="w-1/2">
                  <Button variant="default" size="sm">
                    Sign up
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
