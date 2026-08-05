import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../CSS/Cart.css";

import {
  Decreasecount,
  Deleteproduct,
  Increasecount,
} from "../Slice/CartSlice";

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const CART = useSelector((state) => state.cart.Cart);

  const [Totalamount, setTotalamount] = useState("0.00");
  const [CartAdvanced, setCartAdvanced] = useState([]);

 useEffect(() => {
  if (!Array.isArray(CART)) {
    setTotalamount("0.00");
    setCartAdvanced([]);
    return;
  }

  const totalPrice = CART.reduce(
    (acc, item) => acc + item.price * item.count,
    0
  );

  setTotalamount(totalPrice.toFixed(2));

  setCartAdvanced(
    CART.map((item) => ({
      ...item,
      Totalprice: item.price * item.count,
    }))
  );
}, [CART]);


  const checkout = async () => {
    const checklogin = localStorage.getItem("Login");

    if (checklogin !== "true") {
      if (window.confirm("You need to login first.")) {
        navigate("/login");
      }
      return;
    }

    if (CART.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/payment",
        {
          totalBill: Totalamount,
          items: CART,
        }
      );

      if (response.status === 200 && response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error(error);
      alert("Payment Failed");
    }
  };

  return (
    <>
      <div className="Cart__Container">
        {CartAdvanced.map((prod) => (
          <div className="Cart__Product" key={prod.id}>
            <div className="Cart__Checkboxandimg">
              <img src={prod.image} alt={prod.name} />
            </div>

            <div className="Cart_nameandothers">
              <div className="Cart__nameandcount">
                <h3>{prod.name}</h3>

                <div className="Cart__Count">
                  <button
                    className="Cart__Count--decrease"
                    onClick={() => dispatch(Decreasecount(prod.id))}
                  >
                    -
                  </button>

                  <p>{prod.count}</p>

                  <button
                    className="Cart__Count--increase"
                    onClick={() => dispatch(Increasecount(prod.id))}
                  >
                    +
                  </button>
                </div>

                <h4>Rs. {prod.Totalprice}</h4>
              </div>

              <div
                className="Cart__Delete"
                onClick={() => dispatch(Deleteproduct(prod.id))}
              >
                🗑️
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="Cart__AddtoCartandamount">
        <div className="Cart_TotalAmount">
          <h2>Total Bill : Rs. {Totalamount}</h2>
        </div>

        <div className="Cart__button">
          <button
            className="Cart_AddToCart"
            onClick={checkout}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}

export default Cart;