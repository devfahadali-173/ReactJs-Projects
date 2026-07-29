import { useState } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./Components/LoginPage";
import SignUp from "./Components/SignUp";
import Protected from "./Components/Protected";
import Cart from "./Components/Cart";
import HomePage from "./Components/HomePage";
import Navbar from "./Components/Navbar";
import ProductPage from "./Components/Productpage";
import Productinfo from "./Components/Productinfo";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Protected Component={HomePage} />} />
        <Route path="/Cart" element={<Protected Component={Cart} />} />
        <Route
          path="/product/:slug"
          element={<Protected Component={ProductPage} />}
        />
        <Route
          path="/productinfo/:slug"
          element={<Protected Component={Productinfo} />}
        />

        <Route path="/Login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  );
}

export default App;
