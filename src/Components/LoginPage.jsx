import React from "react";
import Button from "./Button";
import "../CSS/LoginPage.css";
import Textbox from "./Textbox";
import { ToastContainer, toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reenterPassword, setReenterPassword] = useState("");
  const [btnactive, setbuttonactive] = useState(false);
  const [passwordrules, setPasswordrules] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const chk = passwordrules;
  function validatedata() {
    const emaillocal = localStorage.getItem("Email");
    const passwordlocal = localStorage.getItem("Passowrd");
    if (emaillocal === email && password === passwordlocal) {
      localStorage.setItem("Login",true);
      navigate("/");

    } else {
      toast.warning("Your Credentials are not correct!");
    }
  }
  return (
    <>
      <div className="Login__MainContainer">
        <div className="Login--Card">
          <h1>Login</h1>

          <Textbox
            value="email"
            id="username"
            name="username"
            type="text"
            placeholder="Enter your Email"
            change={(e) => setEmail(e.target.value)}
          />
          <div class="Login__Password">
            <Textbox
              value="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              change={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="Login__password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <svg
                  xmlns="http://w3.org"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" x2="22" y1="2" y2="22" />
                </svg>
              ) : (
                <svg
                  xmlns="http://w3.org"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          <Button name="Login" fun={validatedata} />
          <p>
            If you don't have an account?
            <u
              className="Login--SignUpLink"
              onClick={() => navigate("/signup")}
            >
              {" "}
              SignUp
            </u>
          </p>

          <ToastContainer />
        </div>
      </div>
    </>
  );
}

export default LoginPage;
