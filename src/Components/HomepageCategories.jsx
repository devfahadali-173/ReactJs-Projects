import React, { useState } from "react";
import CategoriesCard from "./CategoriesCard";
import "../CSS/HomePageCategories.css";
import { data, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { getProductsByCategory } from "../fetch/Api.js";
import { Navigate } from "react-router-dom";
function HomepagCategories() {
  const navigate = useNavigate();
  const CategoriesData = [
    {
      id: 1,
      name: "Grocery",
      image: "src\\assets\\food.png",
      slug: "groceries",
    },
    {
      id: 2,
      name: "Beauty",
      image: "src\\assets\\makeup.png",
      slug: "beauty",
    },
    {
      id: 3,
      name: "Smart Phone",
      image: "src\\assets\\Mobilephone1.png",
      slug: "smartphones",
    },
    {
      id: 4,
      name: "Tablet",
      image: "src\\assets\\tablet (1).png",
      slug: "tablets",
    },
  ];

  return (
    <>
      <div class="Categories">
        <h1>Categories</h1>
        <div class="Categories__Card">
          {CategoriesData.map((e) => (
            // console.log(e.slug),
            <CategoriesCard
              key={e.id}
              image={e?.image}
              name={e.name}
              click={() => {
                navigate(`/product/${e.slug}`);
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default HomepagCategories;
