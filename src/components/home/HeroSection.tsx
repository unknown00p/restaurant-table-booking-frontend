import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { ChevronRight, Star } from "lucide-react";

const HeroSection: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br pt-20 from-gray-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-100 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-50 animate-float"></div>
        <div className="absolute top-60 -left-40 w-80 h-80 bg-purple-100 dark:bg-purple-900/20 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
        <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-rose-100 dark:bg-rose-900/10 rounded-full blur-3xl opacity-40 animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center min-h-screen lg:min-h-[90vh] py-12 lg:py-0">
          <div className="lg:w-1/2 lg:pr-16 max-w-2xl mb-16 lg:mb-0">
            <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <Star size={14} />
              <span>Trusted by 10,000+ food enthusiasts</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white mb-6 animate-slide-up">
              Savor extraordinary
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
                dining moments
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 animate-slide-up animation-delay-100">
              Discover curated restaurants, reserve tables effortlessly, and 
              create memories at the finest dining spots in your city. 
              Your perfect meal awaits.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-slide-up animation-delay-200">
              <Link to="/restaurants" className="group">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 group-hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/25"
                >
                  <span>Explore Restaurants</span>
                  <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-gray-800 transition-all duration-300"
                >
                  How It Works
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="lg:w-1/2 relative">
            <div className="relative">
              {/* Floating card */}
              {/* <div className="absolute -bottom-6 -right-6 lg:bottom-auto lg:top-10 lg:-right-6 z-20 animate-float">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-2xl shadow-black/10 backdrop-blur-sm border border-gray-100 dark:border-gray-700 max-w-xs">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                      <Star size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Reserved Successfully!</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Le Petit Bistro • 8:30 PM</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Table for 2</div>
                    <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full">
                      Confirmed
                    </div>
                  </div>
                </div>
              </div> */}
              
              <div className="relative z-10">
                <div className="overflow-hidden rounded-3xl shadow-2xl shadow-indigo-500/10 border-2 border-white dark:border-gray-700">
                  <img
                    loading="lazy"
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Modern restaurant dining experience"
                    className="w-full h-[200px] lg:h-[400px] object-cover transform transition-all duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;