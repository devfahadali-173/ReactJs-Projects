import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "../CSS/TrendingProductsCards.css";
import TrendingCards from "./TrendingCards";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchAllCategories, getProductsByCategory } from "../fetch/Api.js";
import { AddintoCartFavourites } from "../Slice/CartSlice.js";
import { useDispatch } from "react-redux";
import { ToastContainer,toast } from "react-toastify";
function TrendingProductsCards() {
  const dispatch=useDispatch();
  const [AllProducts, setAllProducts] = useState([]);
  const [Grocery, setGrocery] = useState([]);
  const [Laptop, setLaptop] = useState([]);
  const [showData, setShowData] = useState("All");
  const [isloading, setisloading] = useState(true);
  const [currentpage, setcurrentpage] = useState(0);
  async function getProductsData() {
    const data = await fetchAllCategories();
    const filtereddata = data.filter((e) => e.rating >= 3);
    return filtereddata;
  }
  // useEffect(() => {
  //   setFavouriteAdvanced(
  //     Favourite.map((item) => ({
  //       ...item,
  //       isChecked: false,
  //       count: 0,
  //     })),
  //   );
  // }, [Favourite]);
  const loadingSlots = Array.from({ length: 8 }, (_, index) => index + 1);
  useEffect(() => {
    async function getGrocery() {
      const data = await getProductsByCategory("groceries");
      const filtereddatagroceries = data.filter((e) => e.rating >= 3);
      setGrocery(
        filtereddatagroceries.map((item) => ({
          ...item,
          isChecked: false,
          count: 0,
        })),
      );
      setisloading(false);
    }
    async function getLaptop() {
      const data = await getProductsByCategory("laptops");
      const filtereddatalaptop = data.filter((e) => e.rating >= 3);
      setLaptop(
        filtereddatalaptop.map((item) => ({
          ...item,
          isChecked: false,
          count: 0,
        })),
      );
      setisloading(false);
    }
    getGrocery();
    getLaptop();
  }, []);
  const { data: CategoriesData, isLoading } = useQuery({
    queryKey: ["Categories"],
    queryFn: getProductsData,
    placeholderData: keepPreviousData,
  });
  const categoriesList = CategoriesData || [];
  useEffect(() => {
    setAllProducts(
      categoriesList.map((item) => ({
        ...item,
        isChecked: false,
        count: 0,
      })),
    );
  }, [CategoriesData]);
  function toggleincreasegrocery(id) {
    setGrocery((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  }
  function toggledecreasegrocery(id) {
    setGrocery((prev) =>
      prev.map((item) =>
        item.id === id && item.count > 0
          ? { ...item, count: item.count - 1 }
          : item,
      ),
    );
  }
  function toggleincreaselaptop(id) {
    setLaptop((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  }
  function toggledecreaselaptop(id) {
    setLaptop((prev) =>
      prev.map((item) =>
        item.id === id && item.count > 0
          ? { ...item, count: item.count - 1 }
          : item,
      ),
    );
  }
  function toggleincreaseallproducts(id) {
    setAllProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  }
  function toggledecreasallproducts(id) {
    setAllProducts((prev) =>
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
      toast.success("Add to Cart Successfully")
    }
  }
  const postperpage = 12;
  const totalpages = Math.ceil(CategoriesData?.length / postperpage);
  const start = currentpage * postperpage;
  const end = start + postperpage;
  return (
    <div class="Products__MainContainer" id="Trending_products">
      <div class="Products_MetaData">
        <h1 className="Products_MetaData--heading">Trending Products</h1>
        <div className="Products_MetaData--Buttons">
          <button
            className={
              showData == "All" ? "Products--button active" : "Products--button"
            }
            onClick={() => setShowData("All")}
          >
            All
          </button>
          <button
            className={
              showData == "grocery"
                ? "Products--button active"
                : "Products--button"
            }
            onClick={() => setShowData("grocery")}
          >
            Grocery
          </button>
          <button
            className={
              showData == "laptop"
                ? "Products--button active"
                : "Products--button"
            }
            onClick={() => setShowData("laptop")}
          >
            Laptops
          </button>
        </div>
        {showData == "All" && (
          <div>
            <div class="Products__Cards Products_Change">
              {isLoading
                ? loadingSlots.map((e) => (
                    <TrendingCards
                      key={e}
                      image=""
                      name=""
                      price=""
                      rating=""
                    />
                  ))
                : AllProducts.slice(start, end).map((e) => (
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
              <br />
            </div>
            <div class="TrendingProducts_pagination">
              <button
                disabled={currentpage === 0}
                onClick={() => {
                  setcurrentpage((prev) => prev - 1);
                }}
              >
                Prev
              </button>
              <p>{currentpage + 1}</p>
              <button
                disabled={currentpage === totalpages - 1}
                onClick={() => {
                  setcurrentpage((prev) => prev + 1);
                }}
              >
                Next
              </button>
            </div>
          </div>
        )}
        {showData == "grocery" && (
          <div class="Products__Cards">
            {isloading
              ? loadingSlots.map((e) => (
                  <TrendingCards key={e} image="" name="" price="" rating="" />
                ))
              : Grocery.map((e) => (
                  <TrendingCards
                    key={e.id}
                    id={e.id}
                    image={e?.images[0]}
                    name={e.title}
                    price={e.price}
                    rating={e.rating}
                    category={e.category}
                    count={e.count}
                    increasecount={() => toggleincreasegrocery(e.id)}
                    decreasecount={() => toggledecreasegrocery(e.id)}
                    addtocart={() =>
                      toogleaddtocart(e.id, e.title, e?.images[0], e.count, e.price)
                    }
                  />
                ))}
          </div>
        )}
        {showData == "laptop" && (
          <div class="Products__Cards">
            {isloading
              ? loadingSlots.map((e) => (
                  <TrendingCards key={e} image="" name="" price="" rating="" />
                ))
              : Laptop.map((e) => (
                  <TrendingCards
                    key={e.id}
                    id={e.id}
                    image={e?.images[0]}
                    name={e.title}
                    price={e.price}
                    rating={e.rating}
                    category={e.category}
                    count={e.count}
                    increasecount={() => toggleincreaselaptop(e.id)}
                    decreasecount={() => toggledecreaselaptop(e.id)}
                    addtocart={() =>
                      toogleaddtocart(e.id, e.title, e?.images[0], e.count, e.price)
                    }
                  />
                ))}
          </div>
        )}
        <ToastContainer/>
      </div>
    </div>
  );
}

export default TrendingProductsCards;
