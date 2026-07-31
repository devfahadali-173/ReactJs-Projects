import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import "../CSS/FavouriteProduct.css";
function FavouriteProducts() {
  const Favourite = useSelector((state) => state.favourite.Favourities);
  const [FavouriteAdvanced, setFavouriteAdvanced] = useState([]);

  useEffect(() => {
    setFavouriteAdvanced(
      Favourite.map((item) => ({
        ...item,
        isChecked: false,
        count: 0,
      })),
    );
  }, [Favourite]);
  console.log(FavouriteAdvanced);
  function togglecheckbox(id) {
    setFavouriteAdvanced((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isChecked: !item.isChecked } : item,
      ),
    );
  }
  function toggleincrease(){
    setFavouriteAdvanced((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count+1} : item,
      ),
    );
  }
   function toggledecrease(){
    setFavouriteAdvanced((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count-1} : item,
      ),
    );
  }
  return (
    <>
      <div class="Favourite__Container">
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
                  <button className="Favourite__Count--decrease" onClick={()=>toggledecrease(prod.id)}>-</button>
                  <p>{prod.count}</p>
                  <button className="Favourite__Count--increase" onClick={()=>toggleincrease(prod.id)}>+</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default FavouriteProducts;
