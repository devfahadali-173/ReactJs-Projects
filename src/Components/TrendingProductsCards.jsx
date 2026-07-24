import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "../CSS/TrendingProductsCards.css";
import TrendingCards from "./TrendingCards";
// import { fetchAllCategories } from "../Fetch/Api.js";
// import { fetchAllCategories } from "..fetch/Api.js";
// import { getProductsByCategory } from "../fetch/Api.js";
// import { getprodectsbyslug } from "../Fetch/Api.js";
// import { getprodectsbyslug } from "../Fetch/Api.js";
// import { getProductsByCategory } from "../Fetch/Api.js";
import { fetchAllCategories, getProductsByCategory } from "../fetch/Api.js";
function TrendingProductsCards() {
  const [CategoriesData, setCategoriesData] = useState([]);
  const [AllProducts, setAllProducts] = useState([]);
  const [Grocery, setGrocery] = useState([]);
  const [Laptop, setLaptop] = useState([]);
  const [showData, setShowData] = useState("All");
  const [isloading, setisloading] = useState(true);
  const loadingSlots =Array(8).fill(0);
  useEffect(() => {
    const di = [1, 3, 4, 4];
    async function getProductsData() {
      const data = await fetchAllCategories();
      const filtereddata=data.filter((e)=>e.rating>=3)
      setCategoriesData(filtereddata);
      setisloading(false);
    }
    async function getGrocery() {
      const data = await getProductsByCategory("groceries");
     const filtereddatagroceries=data.filter((e)=>e.rating>=3)
      // console.log(filtereddatagroceries);
      setGrocery(filtereddatagroceries);
      setisloading(false);
    }
    async function getLaptop() {
      const data = await getProductsByCategory("laptops");
      const filtereddatalaptop=data.filter((e)=>e.rating>=3)
      setLaptop(filtereddatalaptop);
      setisloading(false);
    }
    getProductsData();
    getGrocery();
    getLaptop();
  }, []);
  return (
    <div class="Products__MainContainer">
      <div class="Products_MetaData">
        <h1 className="Products_MetaData--heading">Trending Products</h1>
        <div className="Products_MetaData--Buttons">
          <button className={showData=="All"?"Products--button active":"Products--button"} onClick={() => setShowData("All")}>All</button>
          <button className={showData=="grocery"?"Products--button active":"Products--button"} onClick={() => setShowData("grocery")}>Grocery</button>
          <button className={showData=="laptop"?"Products--button active":"Products--button"} onClick={() => setShowData("laptop")}>Laptops</button>
        </div>
        {showData == "All" && (
          <div class="Products__Cards">
            {isloading
              ? loadingSlots.map((e) => (
                  <TrendingCards
                    key={e.id}
                    image=""
                    name=""
                    price=""
                    rating=""
                  />
                ))
              : CategoriesData.map((e) => (
                  <TrendingCards
                    key={e.id}
                    image={e?.images[0]}
                    name={e.title}
                    price={e.price}
                    rating={e.rating}
                  />
                ))}
          </div>
        )}
        {showData == "grocery" && (
          <div class="Products__Cards">
            {isloading
              ? loadingSlots.map((e) => (
                  <TrendingCards
                    key={e.id}
                    image=""
                    name=""
                    price=""
                    rating=""
                  />
                ))
              : Grocery.map((e) => (
                  <TrendingCards
                    key={e.id}
                    image={e?.images[0]}
                    name={e.title}
                    price={e.price}
                    rating={e.rating}
                  />
                ))}
          </div>
        )}
        {showData == "laptop" && (
          <div class="Products__Cards">
            {isloading
              ? loadingSlots.map((e) => (
                  <TrendingCards
                    key={e.id}
                    image=""
                    name=""
                    price=""
                    rating=""
                  />
                ))
              : Laptop.map((e) => (
                  <TrendingCards
                    key={e.id}
                    image={e?.images[0]}
                    name={e.title}
                    price={e.price}
                    rating={e.rating}
                  />
                ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TrendingProductsCards;
