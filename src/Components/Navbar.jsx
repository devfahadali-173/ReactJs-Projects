import React, { useState } from "react";
import "../CSS/Navbar.css";
import Button from "./Button";
function Navbar() {
  const [profileNavbar, setProfileNavbar] = useState(false);
  const [SearchBarShow, setSearchBarShow] = useState(false);
  const [FavouritesShow, setFavouriteShow] = useState(false);
  const [CartShow, setCartShow] = useState(false);
  // console.log(profileNavbar);

  return (
    <>
      <div className="Navbar">
        <div className="Navbar__Logo">
          <img src="freshmart_logo_preview.png" alt="" />
        </div>
        
        <div className="Navbar__Pages">
          <div class="Navbar_Searchbar">
            <input type="text" name="" id="input__SearchBar" placeholder="Enter the Product name"/>
          </div>
          <div
            className="Navbar__icons Navbar__Profile"
            onClick={() => setProfileNavbar(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-user-round-icon lucide-user-round"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>
          </div>
          <div
            className="Navbar__icons Navbar__Favourite"
            onClick={() => setFavouriteShow(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-heart-icon lucide-heart"
            >
              <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
            </svg>
          </div>
          <div className="Navbar__icons Navbar__Cart" onClick={() => setCartShow(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-shopping-cart-icon lucide-shopping-cart"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>{" "}
          </div>
          <div
            className="Navbar__icons Navbar__Search"
            onClick={() => setSearchBarShow(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-search-icon lucide-search"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </div>
        </div>
        <div
          className={`navbar__mobileView--Profile ${profileNavbar ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon"
            onClick={() => setProfileNavbar(false)}
          >
            <a className="header__navLink">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>
          <h1>Profile</h1>
        </div>
        <div
          className={`navbar__mobileView--Favourite ${FavouritesShow ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon"
            onClick={() => setFavouriteShow(false)}
          >
            <a className="header__navLink">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>
          <h1>Favourite</h1>
        </div>
        <div
          className={`navbar__mobileView--Cart ${CartShow ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon"
            onClick={() => setCartShow(false)}
          >
            <a className="header__navLink">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>
          <h1>Cart</h1>
        </div>
        <div
          className={`navbar__mobileView--Search ${SearchBarShow ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon"
            onClick={() => setSearchBarShow(false)}
          >
            <a className="header__navLink">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>

          <h2>Search</h2>

          <input type="text" />

          <Button name="Search" />
        </div>
      </div>
    </>
  );
}

export default Navbar;
