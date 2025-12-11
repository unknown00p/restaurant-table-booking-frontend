import RestaurantHeader from "@/components/res-details/RestaurantHeader";
import BookingCard from "@/components/res-details/BookingCard";
import RestaurantTabs from "@/components/res-details/RestaurantTabs";
import GoogleMapEmbed from "@/components/res-details/GoogleMapEmbed";
import Layout from "@/components/layout/Layout";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getRestaurantById } from "@/api/restaurant.api";
import { Restaurant } from "@/types";

export default function RestaurantPage() {
  const { id } = useParams() ?? "";

  const {
    data: ResData,
    isLoading: ResIsLoading,
    error: resError,
  } = useQuery({
    queryKey: ["RestaurantId", id],
    queryFn: async () =>
      await getRestaurantById({
        restaurantId: String(id),
      }),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    staleTime: Infinity,
    retry: false,
    enabled: !!id,
  });

  if (ResIsLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          Loading restaurant data...
        </div>
      </Layout>
    );
  }

  if (resError) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64 text-red-500">
          Error: {resError.message}
        </div>
      </Layout>
    );
  }

  if (!ResData?.data?.data) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          Restaurant not found
        </div>
      </Layout>
    );
  }

  const restaurantData: Restaurant = ResData?.data.data;
  // console.log("restaurantData", restaurantData);

  const RestaurantHeaderData = {
    mainImage: restaurantData.mainImage,
    name: restaurantData.name,
    mainCuisineName: restaurantData.mainCuisine.name,
    location: restaurantData.location,
    contactNo: restaurantData.contactNo,
    expenseType: restaurantData.expenseType
  };

  const RestaurantTabsData = {
    description: restaurantData.description,
    openTime: restaurantData.openTime,
    closeTime: restaurantData.closeTime,
    dressCode: restaurantData.dressCode,
    executiveChef: restaurantData.executiveChef,
    paymentOptions: restaurantData.paymentOptions,
    mainCuisine: restaurantData.mainCuisine,
    subCuisines: restaurantData.subCuisines,
    subImages: restaurantData.subImages,
  }

  return (
    <Layout>
      <div className="px-4 md:px-10 mt-24 mb-10">
        <RestaurantHeader data={RestaurantHeaderData} />
        <div className="flex flex-col-reverse lg:flex-row gap-10 mt-10">
          <div className="flex-1">
            <RestaurantTabs data={RestaurantTabsData}/>
            <GoogleMapEmbed location={restaurantData.location} name={restaurantData.name}/>
          </div>
          <BookingCard />
        </div>
      </div>
    </Layout>
  );
}

// import React, { useState } from "react";
// import { useParams, useSearchParams } from "react-router-dom";
// import Layout from "../components/layout/Layout";
// import RestaurantInfo from "../components/restaurant-detail/RestaurantInfo";
// import RestaurantGallery from "../components/restaurant-detail/RestaurantGallery";
// import MenuHighlights from "../components/restaurant-detail/MenuHighlights";
// import ReservationForm from "../components/restaurant-detail/ReservationForm";
// import { useQuery } from "@tanstack/react-query";
// import { getRestaurantById } from "../api/restaurant.api";
// import { Button } from "@/components/ui/Button";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Star, Clock, MapPin, Calendar, Utensils, Phone } from "lucide-react";

// const RestaurantDetailPage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [activeTab, setActiveTab] = useState<"info" | "menu">("info");

//   console.log(id);

//   const { data, isLoading, error } = useQuery({
//     queryKey: ["restaurant"],
//     queryFn: async () => {
//       return await getRestaurantById({ restaurantId: id! });
//     },
//   });

//   const restaurant = data?.data.data;

//   if (isLoading) {
//     return (
//       <Layout>
//         <div className="flex justify-center items-center min-h-screen">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
//         </div>
//       </Layout>
//     );
//   }

//   if (!data) {
//     return (
//       <Layout>
//         <div className="container mx-auto px-4 py-16 text-center">
//           <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
//             Restaurant Not Found
//           </h2>
//           <p className="text-secondary-600 dark:text-secondary-400">
//             The restaurant you're looking for doesn't exist or has been removed.
//           </p>
//         </div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout>
//       {/* Restaurant header/hero section */}
//       <div className="bg-white dark:bg-[#0d1629] text-gray-900 dark:text-white min-h-screen px-4 md:px-10 pb-20 mt-24">
//       {/* Hero Section */}
//       <div className="pt-6 pb-4 border-b border-gray-200 dark:border-gray-700">
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//           <div>
//             <h1 className="text-3xl font-bold mb-2">Spago at Bellagio</h1>
//             <div className="flex flex-wrap gap-4 items-center text-sm text-gray-600 dark:text-gray-300">
//               <span className="flex items-center gap-1">
//                 <Star className="h-4 w-4 text-yellow-400" /> 4.8 (1,234)
//               </span>
//               <span className="flex items-center gap-1">
//                 <Utensils className="h-4 w-4" /> American $$$
//               </span>
//               <span className="flex items-center gap-1">
//                 <MapPin className="h-4 w-4" /> Bellagio Hotel, Las Vegas
//               </span>
//               <span className="flex items-center gap-1">
//                 <Phone className="h-4 w-4" /> (702) 123-4567
//               </span>
//             </div>
//           </div>
//           <Button className="mt-4 md:mt-0 bg-[#e31837] text-white hover:bg-[#c41630]">
//             <Calendar className="w-4 h-4 mr-2" /> Book a Table
//           </Button>
//         </div>

//         {/* Image Gallery */}
//         <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2 rounded overflow-hidden">
//           <img src="/images/restaurant1.jpg" className="h-48 w-full object-cover" alt="Spago interior" />
//           <img src="/images/restaurant2.jpg" className="h-48 w-full object-cover" alt="Dish" />
//           <img src="/images/restaurant3.jpg" className="h-48 w-full object-cover" alt="Bar area" />
//           <img src="/images/restaurant4.jpg" className="h-48 w-full object-cover" alt="Terrace" />
//         </div>
//       </div>

//       {/* Tabs */}
//       <Tabs defaultValue="overview" className="mt-8">
//         <TabsList className="bg-gray-100 dark:bg-gray-800 w-full max-w-2xl">
//           <TabsTrigger value="overview">Overview</TabsTrigger>
//           <TabsTrigger value="menu">Menu</TabsTrigger>
//           <TabsTrigger value="photos">Photos</TabsTrigger>
//           <TabsTrigger value="reviews">Reviews</TabsTrigger>
//         </TabsList>

//         <TabsContent value="overview">
//           <div className="mt-4 space-y-4 text-sm leading-relaxed">
//             <p>
//               Wolfgang Puck’s legendary flagship fine dining restaurant brings an innovative, market-driven menu
//               to the Las Vegas Strip, overlooking the spectacular Bellagio fountains.
//             </p>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
//               <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl shadow-sm space-y-2">
//                 <h4 className="text-md font-medium">Hours of Operation</h4>
//                 <p className="flex items-center gap-2">
//                   <Clock className="w-4 h-4" /> Mon–Sun: 11:00 AM – 11:00 PM
//                 </p>
//               </div>
//               <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl shadow-sm space-y-2">
//                 <h4 className="text-md font-medium">Dining Style</h4>
//                 <p>Fine Dining</p>
//               </div>
//               <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl shadow-sm space-y-2">
//                 <h4 className="text-md font-medium">Dress Code</h4>
//                 <p>Business Casual</p>
//               </div>
//               <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl shadow-sm space-y-2">
//                 <h4 className="text-md font-medium">Parking Details</h4>
//                 <p>Valet & Self Parking Available</p>
//               </div>
//               <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl shadow-sm space-y-2">
//                 <h4 className="text-md font-medium">Payment Options</h4>
//                 <p>AMEX, Discover, MasterCard, Visa</p>
//               </div>
//               <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl shadow-sm space-y-2">
//                 <h4 className="text-md font-medium">Executive Chef</h4>
//                 <p>Wolfgang Puck</p>
//               </div>
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="menu">
//           <div className="mt-4 space-y-2">
//             <p className="font-medium">Popular dishes include:</p>
//             <ul className="list-disc ml-5">
//               <li>Truffle Tagliatelle</li>
//               <li>Signature Spago Pizza</li>
//               <li>Seafood Platter</li>
//             </ul>
//           </div>
//         </TabsContent>

//         <TabsContent value="photos">
//           <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
//             <img src="/images/dish1.jpg" className="rounded-xl h-48 object-cover" alt="Dish 1" />
//             <img src="/images/dish2.jpg" className="rounded-xl h-48 object-cover" alt="Dish 2" />
//             <img src="/images/interior.jpg" className="rounded-xl h-48 object-cover" alt="Interior" />
//           </div>
//         </TabsContent>

//         <TabsContent value="reviews">
//           <div className="mt-4 space-y-4">
//             <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl shadow">
//               <p className="font-semibold">⭐️⭐️⭐️⭐️⭐️ – John D.</p>
//               <p className="text-sm mt-1">
//                 Fantastic atmosphere and world-class food. The view of the fountains is stunning. Highly recommended.
//               </p>
//             </div>
//             <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl shadow">
//               <p className="font-semibold">⭐️⭐️⭐️⭐️ – Lisa M.</p>
//               <p className="text-sm mt-1">
//                 The desserts were out of this world! Great service too.
//               </p>
//             </div>
//           </div>
//         </TabsContent>
//       </Tabs>
//     </div>
//     </Layout>
//   );
// };

// export default RestaurantDetailPage;
