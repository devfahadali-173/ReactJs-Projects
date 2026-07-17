import React from "react";
import Navbar from "./Navbar";
import "../CSS/Homepage.css";
import HeroSection from "./HeroSection";
import HomepagCategories from "./HomepagCategories";
const HomePage = () => {
  return (
    <>
      <Navbar />
      <div className="HomePage">
        <HeroSection/>
      </div>
      <HomepagCategories/>
    </>
  );
};

export default HomePage;
