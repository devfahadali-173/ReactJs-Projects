import React from "react";
import "../CSS/Footer.css";
import {HashLink} from "react-router-hash-link"
function Footer() {
  return (
    <>
      <div class="Footer__mainContainer">
        <div class="Footer__mainContainer--Section">
          <div class="Footer__image">
            <img
              src="src\assets\freshmart_logo_preview.png"
              alt=""
              loading="lazy"
            />
          </div>
          <div class="Footer__SocialLinks">
            <div class="Footer__SocialLinks--icons">
              <img src="src\assets\facebook.png" alt="" />
            </div>
            <div class="Footer__SocialLinks--icons">
              <img src="src\assets\twitter.png" alt="" />
            </div>
            <div class="Footer__SocialLinks--icons">
              <img src="src\assets\youtube.png" alt="" />
            </div>
            <div class="Footer__SocialLinks--icons">
              <img src="src\assets\linkedin.png" alt="" />
            </div>
          </div>
        </div>
        <div class="Footer__mainContainer--Section">
          <h3>Links</h3>
          <p><HashLink smooth to="/#Navbar">Navbar</HashLink></p>
          <p><HashLink smooth to="/#HomePage__HeroSection">Hero Section</HashLink></p>
          <p><HashLink smooth to="/#Categories__Section">Categories</HashLink></p>
          <p><HashLink smooth to="/#Trending_products">Trending Products</HashLink></p>
          <p><HashLink smooth to="/#FAQ__Section">FAQ</HashLink></p>

        </div>
        <div class="Footer__mainContainer--Section">
          <h3>Customer Service</h3>
          <p>FAQ</p>
          <p>Contact</p>
          <p>Privacy Policy</p>
          <p>Returns & Refunds</p>
          <p>Cookie Guideline</p>
          <p>Dilevery Information</p>
        </div>
        <div class="Footer__mainContainer--Section">
          <h3>Customer Service</h3>
          <p>FAQ</p>
          <p>Contact</p>
          <p>Privacy Policy</p>
          <p>Returns & Refunds</p>
          <p>Cookie Guideline</p>
          <p>Dilevery Information</p>
        </div>
        <div class="Footer__mainContainer--Section Footer__SubscribeSection">
          <h3>Subscribe Us</h3>
          <p>Subscribe to our letter to get updates about our grand offers.</p>
          <input type="text" placeholder="Email Adress"/>
          <button>Subscribe Us</button>
        </div>
      </div>
    </>
  );
}

export default Footer;
