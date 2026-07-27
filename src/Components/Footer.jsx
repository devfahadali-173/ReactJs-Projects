import React from "react";
import "../CSS/Footer.css";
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
          <h3>Ultras</h3>
          <p>About Us</p>
          <p>Conditions</p>
          <p>Our Journals</p>
          <p>Careers</p>
          <p>Affliate Program</p>
          <p>Ultra Press</p>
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
