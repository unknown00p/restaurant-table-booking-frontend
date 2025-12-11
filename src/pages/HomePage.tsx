import React from "react";
import Layout from "../components/layout/Layout";
import HeroSection from "../components/home/HeroSection";
import SearchSection from "../components/home/SearchSection";
import HowItWorks from "../components/home/HowItWorks";
import FeaturedRestaurants from "../components/home/FeaturedRestaurants";
import TestimonialsSection from "../components/home/TestimonialsSection";

const HomePage: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <SearchSection />
      {/* <FeaturedRestaurants /> */}
      <HowItWorks />
      <TestimonialsSection />
    </Layout>
  );
};

export default HomePage;
