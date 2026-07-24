import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { getProductsByCategory } from "../Fetch/Api.js";
import TrendingCards from "./TrendingCards";
import Skeleton from "react-loading-skeleton";
const ProductPage = () => {
  const [Products, setProducts] = useState([]);
  const { slug } = useParams();
  const [isloading,setisloading]=useState(true);
  useEffect(() => {
    async function getProducts() {
      const data = await getProductsByCategory(slug);
      setProducts(data);
      console.log(data);
      isloading(false);
    }
    getProducts();
    console.log(Products);
  }, []);
  return (
    <>
      <Navbar />
      {
        isloading ?  <Skeleton/> :''
      }
      <div className="Products">
        <div class="Products__Cards">
          {Products.map((e) => (
            <TrendingCards
              key={e.id}
              image={e?.images[0]}
              name={e.title}
              price={e.price}
              rating={e.rating}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductPage;
