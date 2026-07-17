import React, { useState } from "react";
import CategoriesCard from "./CategoriesCard";
import "../CSS/HomePageCategories.css";
import { data } from "react-router-dom";
import { useEffect } from "react";

function HomepagCategories() {
  const [CategoriesData, setCategoriesData] = useState([]);
  useEffect(() => {
    const di = [1, 3, 4, 4];
    async function getProductsData() {
      let response = await fetch(
        "https://dummyjson.com/products/category/Groceries?limit=6",
      );
      let data = await response.json();
      console.log("Get Data response", data.products);
      setCategoriesData(data.products);
    }
    getProductsData();
  }, []);

  return (
    <>
      <div class="Categories">
        <h1>Categories</h1>
        <div class="Categories__Card">
          {CategoriesData.map((e) => (
            // console.log(e.title),
            // console.log(e.images),
            <CategoriesCard key={e.id} image={e.images} name={e.title} />
          ))}
        </div>
      </div>
    </>
  );
}

export default HomepagCategories;
