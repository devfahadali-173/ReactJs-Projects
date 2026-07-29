import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
const Productinfo = () => {
  const { slug } = useParams();
  return <>
  <Navbar/>
  <div class="ProductinfoContainer">
    <h1>{slug}</h1>
  </div>
  </>
};

export default Productinfo;
