import React, { useState } from "react";
import "../CSS/Navbar.css";
import Button from "./Button";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchhandle } from "../fetch/Api";
import FavouriteProducts from "./FavouriteProducts";
import Cart from "./Cart";
function Navbar() {
  const [profileNavbar, setProfileNavbar] = useState(false);
  const [SearchBarShow, setSearchBarShow] = useState(false);
  const [FavouritesShow, setFavouriteShow] = useState(false);
  const [SearchBar, setSearchBar] = useState("");
  const [SearchData, setSearchData] = useState([]);
  const [CartShow, setCartShow] = useState(false);
  const [checklogin,setchecklogin]=useState("");
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("darkmode") === "true";
  });
  useEffect(() => {
    if (isDarkMode) {
      localStorage.setItem("darkmode", "true");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      localStorage.setItem("darkmode", "false");
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isDarkMode]);
  function search(item) {
    let data = searchhandle(item, setSearchData);
  }
  useEffect(()=>{
     const chklogin = localStorage.getItem("Login");
     setchecklogin(chklogin);
  },[Button])
  return (
    <>
      <div className="Navbar" id="Navbar">
        <div className="Navbar__Logo">
          <img
            src="/src\assets\freshmart_logo_preview.png"
            alt=""
            loading="lazy"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="Navbar__Pages Navbar_SearchBaranddata">
          <div className="Navbar_Searchbar">
            <input
              type="text"
              name=""
              id="input__SearchBar"
              value={SearchBar}
              placeholder="Enter the Product name"
              onChange={(e) => {
                const value = e.target.value;
                (setSearchBar(value), search(value));
              }}
            />
            {SearchData.length > 0 && (
              <div className="Navbar__SearchDataContainer">
                {SearchData &&
                  SearchData.map((item) => {
                    const urlSlug = item.title
                      .toLowerCase()
                      .replaceAll(" ", "-");
                    return (
                      <div
                        className="Navbar_SearchData"
                        key={item.id}
                        onClick={() => {
                          return (
                            localStorage.setItem("ProductId", item.id),
                            navigate(
                              `/productinfo/${item.category}/${urlSlug}`,
                            ),
                            setSearchBar(""),
                            setSearchData([])
                          );
                        }}
                      >
                        <img src={item?.images[0]} alt="" />
                        <p>{item.title}</p>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
          <div
            className="Navbar__icons Navbar__Home"
            onClick={() => navigate("/")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-house-icon lucide-house"
            >
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
              <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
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
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-user-round-icon lucide-user-round"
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
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-heart-icon lucide-heart"
            >
              <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
            </svg>
          </div>
          <div
            className="Navbar__icons Navbar__Cart"
            onClick={() => setCartShow(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-shopping-cart-icon lucide-shopping-cart"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
          </div>
          <div
            className="Navbar__icons Navbar__Search"
            onClick={() => {
              (setSearchBarShow(true), setSearchBar([]), setSearchData([]));
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-search-icon lucide-search"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </div>
          <div
            className="Navbar__icons Navbar__DarkMode "
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-moon-icon lucide-moon"
            >
              {isDarkMode ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </>
              ) : (
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              )}
            </svg>
          </div>
        </div>
        <div
          className={`navbar__mobileView--Profile ${profileNavbar ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon navbar_closingicon"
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
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>
          <h1 className="Profile__heading">Profile</h1>
          {checklogin === "true" ? (
            <button className="Profile__button Profile__Button-Logout" onClick={()=>{localStorage.setItem("Login",false),setchecklogin(false)}}>
              Logout
            </button>
          ) : (
            <button className="Profile__button Profile__Button-Login" onClick={()=>navigate("/login")}>
              Login
            </button>
          )}
        </div>
        <div
          className={`navbar__mobileView--Favourite ${FavouritesShow ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon navbar_closingicon"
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
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>
          <h1 className="Favourite__heading">Favourite</h1>
          <FavouriteProducts />
        </div>
        <div
          className={`navbar__mobileView--Cart ${CartShow ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon navbar_closingicon"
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
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>
          <h1 className="Cart__heading">Cart</h1>
          <Cart />
        </div>
        <div
          className={`navbar__mobileView--Search ${SearchBarShow ? "is-open" : ""}`}
        >
          <div
            className="navbar__closingNavbarIcon navbar_closingicon"
            onClick={() => {
              (setSearchBarShow(false), setSearchBar([]), setSearchData([]));
            }}
          >
            <a className="header__navLink">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </a>
          </div>

          <h2>Search</h2>

          <input
            type="text"
            value={SearchBar}
            placeholder="Enter the Product name"
            onChange={(e) => {
              const value = e.target.value;
              (setSearchBar(value), search(value));
            }}
          />

          {SearchData.map((item) => {
            const urlSlug = item.title.toLowerCase().replaceAll(" ", "-");

            return (
              <div
                className="navbar__mobileView--SearchData"
                key={item.id}
                onClick={() => {
                  (localStorage.setItem("ProductId", item.id),
                    navigate(`/productinfo/${item.category}/${urlSlug}`),
                    setSearchBar(""),
                    setSearchData([]));
                }}
              >
                <img src={item?.images} alt="" />
                <p>{item.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Navbar;
