import { useState } from 'react'; 
import './App.css'; 
import { Routes, Route } from 'react-router-dom'; 
import LoginPage from './Components/LoginPage'; 
import SignUp from './Components/SignUp'; 
// import Protected from './Components/Protected'; 
import Cart from './Components/Cart'; 
import HomePage from './Components/HomePage'; 
import Navbar from './Components/Navbar'; 
import ProductPage from './Components/Productpage'; 
import Productinfo from './Components/Productinfo'; 
import Checkout from './Components/Checkout';
import Success from './Components/success';

function App() { 
  return ( 
    <> 
      <Routes> 
        <Route path="/" element={<HomePage />} /> 
        <Route path="/Cart" element={<Cart />} /> 
        <Route path="/Checkout" element={<Checkout />} /> 
        <Route path="/success" element={<Success />} /> 
        <Route path="/product/:slug" element={<ProductPage />} /> 
        <Route path="/productinfo/:Category/:Productname" element={<Productinfo />} /> 
        <Route path="/Login" element={<LoginPage />} /> 
        <Route path="/signup" element={<SignUp />} /> 
      </Routes> 
    </> 
  ); 
} 

export default App;
