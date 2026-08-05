import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import "../CSS/FavouriteProduct.css";
import { useDispatch } from "react-redux";
import { AddintoCartFavourites } from "../Slice/CartSlice";
import { ToastContainer, toast } from "react-toastify";

function FavouriteProducts() {
  const Favourite = useSelector((state) => state.favourite.Favourities);
  const CART = useSelector((state) => state.cart.Cart);
  const [FavouriteAdvanced, setFavouriteAdvanced] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    setFavouriteAdvanced(
      Favourite.map((item) => ({
        ...item,
        isChecked: false,
        count: 0,
      })),
    );
  }, [Favourite]);
  function togglecheckbox(id) {
    setFavouriteAdvanced((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isChecked: !item.isChecked } : item,
      ),
    );
  }
  function toggleincrease(id) {
    setFavouriteAdvanced((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  }
  function toggledecrease(id) {
    setFavouriteAdvanced((prev) =>
      prev.map((item) =>
        item.id === id && item.count > 0
          ? { ...item, count: item.count - 1 }
          : item,
      ),
    );
  }
  function toogleaddtocart() {
    FavouriteAdvanced.map((item) => {
      // id, name, image, count,price
      const data = {
        id: item.id,
        name: item.name,
        image: item.image,
        count: item.count,
        price: item.price,
      };
      if (item.isChecked && item.count > 0) {
        dispatch(AddintoCartFavourites(data));
        toast.success("Add to Cart Successfully");
      }
    });
  }
  return (
    <>
      <div className="Favourite__Container">
        {FavouriteAdvanced.map((prod) => {
          return (
            <div className="Favourite__Product" key={prod.id}>
              <div class="Favourite__Checkboxandimg">
                <input
                  type="checkbox"
                  class="large-checkbox"
                  onChange={() => togglecheckbox(prod.id)}
                />
                <img src={prod.image} />
              </div>
              <div class="Favourite__nameandcount">
                <h3>{prod.name}</h3>
                <div className="Favourite__Count">
                  <button
                    className="Favourite__Count--decrease"
                    onClick={() => toggledecrease(prod.id)}
                  >
                    -
                  </button>
                  <p>{prod.count}</p>
                  <button
                    className="Favourite__Count--increase"
                    onClick={() => toggleincrease(prod.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          );
        })}
       
      </div>
       {FavouriteAdvanced.length > 0 && (
          <div className="Favourite__button">
            <button
              className="Favourite_AddToCart"
              onClick={() => toogleaddtocart()}
            >
              Add To Cart
            </button>
            <ToastContainer />
          </div>
        )}
    </>
  );
}

export default FavouriteProducts;
