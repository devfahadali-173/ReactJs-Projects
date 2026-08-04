import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { getProductbyid } from "../fetch/Api";
import "../CSS/Productinfo.css";
import Skeleton from "react-loading-skeleton";
import { useDispatch } from "react-redux";
import { AddintoCartFavourites } from "../Slice/CartSlice.js";

const Productinfo = () => {
  const [loading, setloading] = useState(true);
  const { Productname } = useParams();
  const productId = localStorage.getItem("ProductId");
  const [productdata, setProductData] = useState([]);
  const [mainimage, setMainImage] = useState(null);
  const numericRating = productdata?.rating
    ? Math.round(productdata.rating)
    : 0;
  const dispatch = useDispatch();
  useEffect(() => {
    const data = async () => {
      const product = await getProductbyid(productId);
      setProductData(product);
      setProductData((prev)=>({...prev,count:0}))
      // console.log(product);
      setMainImage(product?.images[0]);
      setloading(false);
    };
    data();
  }, [productId]);
  function toggleincreaseallproducts(id) {
   setProductData((prev)=>({...prev,count:prev.count+1}))
  }
  function toggledecreasallproducts(id) {
       if(productdata.count>0){
       setProductData((prev)=>({...prev,count:prev.count-1}))
       }

  }
  function toogleaddtocart() {
    const data = {
      id: productdata.id,
      name: productdata.title,
      image: productdata?.images[0],
      count: productdata.count,
      price: productdata.price,
    };
    if (productdata.count > 0) {
      dispatch(AddintoCartFavourites(data));
    }
  }

  return (
    <>
      <Navbar />
      <div className="Productinfo__Container">
        <div className="Productinfo_images">
          <div className="Productinfo__images--mainImage">
            {loading === true ? (
              <Skeleton width="100%" height="100%" />
            ) : (
              <img src={mainimage} alt="" />
            )}
          </div>
          <div className="Productinfo__images--Otherimages">
            {loading
              ? [1, 2, 3, 4].map((item) => {
                  return (
                    <div className="Images_otherImage" key={item}>
                      <Skeleton width="100%" height="100%" />
                    </div>
                  );
                })
              : productdata?.images.map((item) => (
                  <div
                    className="Images_otherImage"
                    key={item}
                    onClick={() => setMainImage(item)}
                  >
                    <img src={item} alt="" />
                  </div>
                ))}
          </div>
        </div>
        <div className="Productinfo__metaData">
          <div>
            {loading === true ? <Skeleton /> : <h1>{productdata?.title}</h1>}
            {loading === true ? (
              <Skeleton
                wrapper={(children) => {
                  <div style={{ marginTop: "12px" }}>{children}</div>;
                }}
              />
            ) : (
              <div
                className="rating-container"
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    style={{
                      fontSize: "24px",
                      color: star <= numericRating ? "#FFD700" : "#CCCCCC",
                    }}
                  >
                    {star <= numericRating ? "★" : "☆"}
                  </span>
                ))}
                <span
                  style={{ marginLeft: "8px", fontSize: "14px", color: "#555" }}
                >
                  ({productdata?.rating})
                </span>
              </div>
            )}
          </div>
          <div className="metaData__price">
            {loading === true ? (
              <Skeleton height="100%" width="100%" />
            ) : (
              <h1>${productdata?.price}</h1>
            )}
          </div>
          <div className="metaData__Description">
            {loading === true ? (
              <Skeleton
                count={4}
                wrapper={({ children }) => (
                  <div style={{ marginTop: "12px" }}>{children}</div>
                )}
              />
            ) : (
              <p>{productdata?.description}</p>
            )}
          </div>
          <div>
            <div className="metaData__Description metaData_stock">
              {loading === true ? (
                <Skeleton />
              ) : (
                <p>{productdata?.stock} in stock</p>
              )}
            </div>
            <div className="metaData_counter">
              {loading === true ? (
                <Skeleton />
              ) : (
                <div style={{ display: "flex" }}>
                  <button className="metaData_counter-decrease" onClick={()=>toggledecreasallproducts(productdata.id)}>-</button>
                  <p>{productdata.count}</p>
                  <button className="metaData_counter-increase" onClick={()=>toggleincreaseallproducts(productdata.id)}>+</button>
                </div>
              )}
            </div>
          </div>
          <div className="metaData_AddtoCart">
            {loading === true ? <Skeleton /> : <button onClick={()=>toogleaddtocart()}>Add To Card</button>}
          </div>

          <div className="metaData_others">
            <p>
              <b>SKU:</b>{" "}
              {loading ? (
                <Skeleton width="80px" style={{ display: "inline-block" }} />
              ) : (
                productdata?.sku
              )}
            </p>

            <p>
              <b>Category:</b>{" "}
              {loading ? (
                <Skeleton width="120px" style={{ display: "inline-block" }} />
              ) : (
                productdata?.category
              )}
            </p>

            <p>
              <b>Tags:</b>{" "}
              {loading ? (
                <Skeleton width="150px" style={{ display: "inline-block" }} />
              ) : 
              Array.isArray(productdata?.tags) ? (
                productdata?.tags.join(", ")
              ) : (
                productdata?.tags
              )}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Productinfo;
