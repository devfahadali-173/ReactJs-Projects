import React from "react";
import Navbar from "./Navbar";
import "../CSS/Homepage.css";
import HeroSection from "./HeroSection";
import HomepagCategories from "./HomepageCategories";
import TrendingProductsCards from "./TrendingProductsCards";
import Skeleton from "react-loading-skeleton";
import FAQ from "./Faq";
import Footer from "./Footer";
import { useSelector } from "react-redux";
const HomePage = () => {
  return (
    <>
      <Navbar />
      <div className="HomePage">
        <HeroSection />
      </div>
      <HomepagCategories />
      <TrendingProductsCards />
      <FAQ />
      <Footer />
    </>
  );
};

export default HomePage;
