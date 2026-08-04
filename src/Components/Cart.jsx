import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import "../CSS/Cart.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Decreasecount,
  Deleteproduct,
  Increasecount,
} from "../Slice/CartSlice";
// import { AddintoCartCarts } from "../Slice/CartSlice";
function Cart() {
  const navigate = useNavigate();
  const CART = useSelector((state) => state.cart.Cart);
  const [Totalamount, setTotalamount] = useState("");
  const [CartAdvanced, setCartAdvanced] = useState([]);
  console.log(CartAdvanced);
  const dispatch = useDispatch();
  useEffect(() => {
    const totalPrice = CART.reduce((accumulator, currentProduct) => {
      return accumulator + (currentProduct.price * currentProduct.count);
    }, 0).toFixed(2);
    setTotalamount(totalPrice);
    setCartAdvanced(
      CART.map((item) => ({
        ...item,
        Totalprice: item.price * item.count,
        isChecked: false,
      })),
    );
  }, [CART]);
  // function togglecheckbox(id) {
  //   setCartAdvanced((prev) =>
  //     prev.map((item) =>
  //       item.id === id ? { ...item, isChecked: !item.isChecked } : item,
  //     ),
  //   );
  // }
  // function toggleincrease(id) {
  //   setCartAdvanced((prev) =>
  //     prev.map((item) =>
  //       item.id === id ? { ...item, count: item.count + 1 } : item,
  //     ),
  //   );
  // }
  // function toggledecrease(id) {
  //   setCartAdvanced((prev) =>
  //     prev.map((item) =>
  //       item.id === id && item.count > 0
  //         ? { ...item, count: item.count - 1 }
  //         : item,
  //     ),
  //   );
  // }
  function toogleaddtocart() {
    CartAdvanced.map((item) => {
      const data = {
        id: item.id,
        name: item.name,
        image: item.image,
        count: item.count,
        price: item.price,
      };
      if (item.isChecked && item.count > 0) {
        dispatch(AddintoCartCarts(data));
      }
    });
  }
  function checkout() {
    const checklogin = localStorage.getItem("Login");
    if (checklogin === "true") {
      navigate("/checkout");
    }
    if (window.confirm("You want to login!")) {
      navigate("/login");
    }
  }
  return (
    <>
      <div className="Cart__Container">
        {CartAdvanced.map((prod) => {
          return (
            <div className="Cart__Product" key={prod.id}>
              <div className="Cart__Checkboxandimg">
                <img src={prod.image} />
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
                </div>
                <div
                  class="Cart__Delete"
                  onClick={() => dispatch(Deleteproduct(prod.id))}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="red"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-trash-icon lucide-trash"
                  >
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M3 6h18" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div class="Cart__AddtoCartandamount">
        <div class="Cart_TotalAmount">Total bill:{Totalamount}</div>
        <div class="Cart__button">
          <button className="Cart_AddToCart" onClick={() => checkout()}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}

export default Cart;
