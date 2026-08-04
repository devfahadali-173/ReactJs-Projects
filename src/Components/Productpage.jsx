import React, { useEffect, useState } from "react";
import Navbar from "./Navbar.jsx";
import { useParams } from "react-router-dom";
import { getProductsByCategory } from "../Fetch/Api.js";
import TrendingCards from "./TrendingCards.jsx";
import Skeleton from "react-loading-skeleton";
import "../CSS/ProductPage.css";
import { useDispatch } from "react-redux";
import { AddintoCartFavourites } from "../Slice/CartSlice.js";
const ProductPage = () => {
  const [Products, setProducts] = useState([]);
  const { slug } = useParams();
  const [isloading, setIsLoading] = useState(true);
  const loadingSlots = Array.from({ length: 8 }, (_, index) => index + 1);
  const dispatch =useDispatch();
  useEffect(() => {
    async function getProducts() {
      const data = await getProductsByCategory(slug);
      setProducts(data.map((item) => ({
          ...item,
          isChecked: false,
          count: 0,
        })),);
      setIsLoading(false);
    }
    getProducts();
  }, []);

  function toggleincreaseallproducts(id) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  }
  function toggledecreasallproducts(id) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id && item.count > 0
          ? { ...item, count: item.count - 1 }
          : item,
      ),
    );
  }
  function toogleaddtocart(Tid, Tname, Timage, Tcount, Tprice) {
    const data = {
      id: Tid,
      name: Tname,
      image: Timage,
      count: Tcount,
      price: Tprice,
    };
  if (Tcount > 0) {
        dispatch(AddintoCartFavourites(data));
      }
    }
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
                  count={e.count}
                   increasecount={() => toggleincreaseallproducts(e.id)}
                      decreasecount={() => toggledecreasallproducts(e.id)}
                      addtocart={() =>
                        toogleaddtocart(e.id, e.title, e?.images[0], e.count, e.price)
                      }

                />
              ))}
        </div>
      </div>
    </>
  );
};

export default ProductPage;
