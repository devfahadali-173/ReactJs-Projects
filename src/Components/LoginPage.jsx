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
  const chk = passwordrules;
  function validatedata() {
    const emaillocal = localStorage.getItem("Email");
    console.log(emaillocal);
    const passwordlocal = localStorage.getItem("Passowrd");
    console.log(passwordlocal);
    if (emaillocal === email && password === passwordlocal) {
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
          <Textbox
            value="password"
            placeholder="Enter your Password"
            change={(e) => setPassword(e.target.value)}
            type="password"
          />
          <Button name="Login" fun={validatedata} />
          <p>
          If you don't have an account? 
            <u className="Login--SignUpLink" onClick={() => navigate("/signup")}> SignUp</u>
          </p>

          <ToastContainer />
        </div>
      </div>
    </>
  );
}

export default LoginPage;
