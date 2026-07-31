import React, { useEffect, useState } from "react";
import Button from "./Button";
import "../CSS/SignUp.css";
import Textbox from "./Textbox";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reenterPassword, setReenterPassword] = useState("");
  const [btnactive, setbuttonactive] = useState(false);
  const [passwordrules, setPasswordrules] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showReenterPassword, setShowReenterPassword] = useState(false);
  const passowrdCapitalLetter = /[A-Z]/.test(password);
  const passswordLowerLetter = /[a-z]/.test(password);
  const passwordnumericcheck = /[0-9]/.test(password);
  const passwordlengthcheck = password.length;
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
    if (!passwordtest) {
      toast.error("Your password is not according to the syntax or too short");
      return;
    } else {
      toast.success("Your password is Correct!");
    }
    const samepassword = password === reenterPassword;
    if (!samepassword) {
      toast.error(
        "Your Password and Again Re-Entered Password doesn't not match ",
      );
    }
    if (emailtest && passwordtest && samepassword) {
      localStorage.setItem("Email", email);
      localStorage.setItem("Passowrd", password);
      toast.success("Congragulation!You are successfully signup");
      navigate("/login");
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
            type={showPassword ? "text" : "password"}
            placeholder="Enter your Email"
            change={(e) => setEmail(e.target.value)}
          />
          <div class="SignUp__Password">
            <Textbox
              value="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              change={(e) => {
                setPassword(e.target.value);
              }}
              click={() => setPasswordrules(true)}
            />

            <button
              type="button"
              className="SignUp__password-toggle-btn"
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
          <div class="SignUp__Password">
            <Textbox
              value="reenterPassword"
              type={showReenterPassword ? "text" : "password"}
              placeholder="Confirm you Password"
              change={(e) => setReenterPassword(e.target.value)}
            />
            <button
              type="button"
               className="SignUp__password-toggle-btn"
              onClick={() => setShowReenterPassword(!showReenterPassword)}
            >
              {showReenterPassword ? (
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
          {passwordrules ? (
            <div className="PassowardRules">
              <ul>
                <li className={passowrdCapitalLetter ? "PasswordRules_li" : ""}>
                  Password must have capital letters.
                </li>
                <li className={passswordLowerLetter ? "PasswordRules_li" : ""}>
                  Password must have small letter
                </li>
                <li className={passwordnumericcheck ? "PasswordRules_li" : ""}>
                  Password must have numeric numbers
                </li>
                <li
                  className={passwordlengthcheck >= 8 ? "PasswordRules_li" : ""}
                >
                  Password length must be greater than 8
                </li>
              </ul>
            </div>
          ) : (
            ""
          )}

          <Button name="SignUp" fun={validatedata} />
          <p>
            If you have an account?
            <u className="Login--SignUpLink" onClick={() => navigate("/login")}>
              {" "}
              Login
            </u>
          </p>
          <ToastContainer />
        </div>
      </div>
    </>
  );
}

export default SignUp;
