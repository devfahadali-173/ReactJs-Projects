import React, { useEffect, useState } from "react";
import Button from "./Button";
import "../CSS/SignUp.css";
import Textbox from "./Textbox";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function SignUp() {
  const navigate=useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reenterPassword, setReenterPassword] = useState("");
  const [btnactive, setbuttonactive] = useState(false);
  const [passwordrules, setPasswordrules] = useState(false);
  const passowrdCapitalLetter=/[A-Z]/.test(password);
  const passswordLowerLetter=/[a-z]/.test(password);
  const passwordnumericcheck=/[0-9]/.test(password);
  const passwordlengthcheck=password.length;
  // const chk=passwordrules;
  // console.log("Chk",chk);
  function validatedata() {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail.com$/;
    const emailtest = emailRegex.test(email);
    if (!emailtest) {
      toast.error("Your email is not according to the syntax");
      return;
    } else {
      toast.success("Your email is Correct!");
    }
    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;

    const passwordtest = strongPasswordRegex.test(password);
    // console.log(passwordtest);
    // console.log(password);
    if (!passwordtest) {
      toast.error("Your password is not according to the syntax or too short");
      return;
    } else {
      toast.success("Your password is Correct!");
    }
    // console.log(password);
    // console.log(reenterPassword);
    const samepassword = password === reenterPassword;
    if (!samepassword) {
      toast.error(
        "Your Password and Again Re-Entered Password doesn't not match ",
      );
    }
    console.log(samepassword);
    if (emailtest && passwordtest && samepassword) {
      localStorage.setItem("Email",email);
      localStorage.setItem("Passowrd",password)
      toast.success("Congragulation!You are successfully signup");
      navigate("/login")
    } else {
      return;
    }
  }

  return (
    <>
      <div className="SignUp__MainContainer">
        <div className="SignUp--Card">
          <h1>Signup</h1>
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
            type="password"
            placeholder="Enter your Password"
            change={(e) => {
              setPassword(e.target.value);
            }}
            click={() => setPasswordrules(true)}
          />
          <Textbox
            value="reenterPassword"
            type="password"
            placeholder="Confirm you Password"
            change={(e) => setReenterPassword(e.target.value)}
          />

          {passwordrules ? (
            <div className="PassowardRules">
              <ul>
                <li className={passowrdCapitalLetter?"PasswordRules_li":""}>Password must have capital letters.</li>
                <li className={passswordLowerLetter?"PasswordRules_li":""}>Password must have small letter</li>
                <li className={passwordnumericcheck?"PasswordRules_li":""}>Password must have numeric numbers</li>
                <li className={passwordlengthcheck>=8?"PasswordRules_li":""}>Password length must be greater than 8</li>
              </ul>
              
            </div>
          ) : (
            ""
          )}

          <Button name="SignUp" fun={validatedata} />
          <p>
          If you have an account? 
            <u className="Login--SignUpLink" onClick={() => navigate("/login")}> Login</u>
          </p>
          <ToastContainer />
        </div>
      </div>
    </>
  );
}

export default SignUp;
