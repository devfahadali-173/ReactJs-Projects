import React from "react";
import "../CSS/TrendingCards.css";
import Skeleton from "react-loading-skeleton";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addorremovevalue } from "../Slice/FavouriteSlice";
import { ToastContainer,toast } from "react-toastify";
const TrendingCards = ({ id, name, image, price, rating, category, count,increasecount,decreasecount,addtocart }) => {
  const navigate = useNavigate();
  const truncateText = (text) => {
    if (!text) return "";
    return text.length > 17 ? `${text.substring(0, 17)}...` : text;
  };
  const urlSlug = name.toLowerCase().replaceAll(" ", "-");
  const favouriteSlice = useSelector((state) => state.favourite.Favourities);
  const chkFavouriteId = favouriteSlice.some((item) => item.id == id);
  const dispatch = useDispatch();
  return (
    <>
      <div
        className="TrendingCards"
        onClick={() => {
          return (
            localStorage.setItem("ProductId", id),
            navigate(`/productinfo/${category}/${urlSlug}`)
          );
        }}
      >
        {image != "" ? (
          <div className="TreandingCards__Heartandimage">
            <div
              className="TrendingCards__Hearts "
              onClick={(e) => {
                return (
                
                  e.stopPropagation(),
                  dispatch(addorremovevalue({ id, name, image, price }))
                 
                );
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill={chkFavouriteId ? "red" : "none"}
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-heart-icon lucide-heart"
              >
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </div>
            <div className="TrendingCards_images">
              {" "}
              <img src={image} alt="" />{" "}
            </div>
          </div>
        ) : (
          <Skeleton width={232} height={180} />
        )}

        <div className="trend">
          {name != "" ? (
            <h1 id="TrendingCards__Name">{truncateText(name)}</h1>
          ) : (
            <Skeleton />
          )}
          {name == "" ? (
            <Skeleton />
          ) : (
            <div className="TrendingCards__Ratingandprice">
              <h1 id="TrendingCards_Price">${price}</h1>
              <div className="TrendingCards__Starandrating">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#eeff00"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-star-icon lucide-star"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                {rating != "" ? (
                  <p id="TrendingCards__rating">{rating}</p>
                ) : (
                  <Skeleton />
                )}
              </div>
            </div>
          )}

          {name != "" ? (
            <div className="TrendingCards__Count">
              <button
                className="TrendingCards__Count--decrease"
                onClick={(e) => {
                  return (e.stopPropagation(),decreasecount());
                }}
              >
                -
              </button>
              <p>{count}</p>
              <button
                className="TrendingCards__Count--increase"
                onClick={(e) => {
                  return (e.stopPropagation(),increasecount());
                }}
              >
                +
              </button>
            </div>
          ) : (
            <Skeleton />
          )}
          {name != "" ? (
            <button id="TrendingCards__AddtoCart" onClick={(e)=>{e.stopPropagation(),addtocart()}}>Add To Cart &rarr;</button>
          ) : (
            <Skeleton />
          )}
        </div>
      </div>
    </>
  );
};

export default TrendingCards;
