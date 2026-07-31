import React, { useEffect, useState } from "react";
import Navbar from "./Navbar.jsx";
import { useParams } from "react-router-dom";
import { getProductsByCategory } from "../Fetch/Api.js";
import TrendingCards from "./TrendingCards.jsx";
import Skeleton from "react-loading-skeleton";
import "../CSS/ProductPage.css";
const ProductPage = () => {
  const [Products, setProducts] = useState([]);
  const { slug } = useParams();
  const [isloading, setIsLoading] = useState(true);
  const loadingSlots = Array.from({ length: 8 }, (_, index) => index + 1);

  useEffect(() => {
    async function getProducts() {
      const data = await getProductsByCategory(slug);
      setProducts(data);
      setIsLoading(false);
    }
    getProducts();
  }, []);
  return (
    <>
      <Navbar />
      <h1 className="ProductPage_Heading">{isloading ? <Skeleton /> : slug}</h1>
      <div className="Products">
        <div class="Products__Cards">
          {isloading
            ? loadingSlots.map((e) => (
                <TrendingCards key={e} image="" name="" price="" rating="" />
              ))
            : Products.map((e) => (
                <TrendingCards
                  key={e.id}
                  id={e.id}
                  image={e?.images[0]}
                  name={e.title}
                  price={e.price}
                  rating={e.rating}
                  category={e.category}
                />
              ))}
        </div>
      </div>
    </>
  );
};

export default ProductPage;
