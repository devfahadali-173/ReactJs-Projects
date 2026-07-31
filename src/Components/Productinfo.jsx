import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { getProductbyid } from "../fetch/Api";
import "../CSS/Productinfo.css";
import Skeleton from "react-loading-skeleton";
const Productinfo = () => {
  const [loading, setloading] = useState(true);
  const { Productname } = useParams();
  const productId = localStorage.getItem("ProductId");
  const [productdata, setProductData] = useState(null);
  const [mainimage, setMainImage] = useState(null);
  const numericRating = productdata?.rating
    ? Math.round(productdata.rating)
    : 0;
  useEffect(() => {
    const data = async () => {
      const product = await getProductbyid(productId);
      setProductData(product);
      setMainImage(product?.images[0]);
      setloading(false);
    };
    data();
  }, [productId]);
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
        <div class="Productinfo__metaData">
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
          <div class="metaData__price">
            {loading === true ? (
              <Skeleton height="100%" width="100%" />
            ) : (
              <h1>${productdata?.price}</h1>
            )}
          </div>
          <div class="metaData__Description">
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
            <div class="metaData__Description metaData_stock">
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
                  <button className="metaData_counter-increase">-</button>
                  <p>0</p>
                  <button className="metaData_counter-decrease">+</button>
                </div>
              )}
            </div>
          </div>
          <div class="metaData_AddtoCart">
            {loading === true ? <Skeleton /> : <button>Add To Card</button>}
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
              ) : /* If your tags are an array, join them with commas to prevent a crash */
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
