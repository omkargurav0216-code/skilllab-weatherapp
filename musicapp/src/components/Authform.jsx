import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "/src/components/Authform.css";

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleSubmit = () => {
  if (!email) {
    setToastMessage("Email is required");
    setShowToast(true);
    return;
  }
  if (!email.includes("@")) {
    setToastMessage("Enter valid email");
    setShowToast(true);
    return;
  }
  if (password.length < 6) {
    setToastMessage("Password must be at least 6 characters");
    setShowToast(true);
    return;
  }
  if (!isLogin && password !== confirmPassword) {
    setToastMessage("Passwords do not match");
    setShowToast(true);
    return;
  }

  setToastMessage(isLogin ? "Login Successful" : "Signup Successful");
  setShowToast(true);
};

  return (
    <>
      <div
        className="toast-container position-fixed top-0 end-0 p-3"
        style={{ zIndex: 9999 }}
      >
        <div
          className={`toast align-items-center text-bg-danger ${
            showToast ? "show" : ""
          }`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body">{toastMessage}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setShowToast(false)}
            ></button>
          </div>
        </div>
      </div>
      <div className="login-container">
        <div className="form-container">
          <div className="form-toggle">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={!isLogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
            >
              SignUp
            </button>
          </div>
          {isLogin ? (
            <>
              <div className="form">
                <h2>LOGIN FORM</h2>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <a href="#" onClick={(e) => e.preventDefault()}>
                  Forgot Password
                </a>

                <button className="loginbtn" onClick={handleSubmit}>
                  <Link className="nav-link" aria-current="page" to="/music">
                    Login
                  </Link>
                </button>
                <p>
                  Not a member?{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsLogin(false);
                    }}
                  >
                    SignUp Now
                  </a>
                </p>
              </div>
            </>
          ) : (
            ""
          )}
          {!isLogin ? (
            <>
              <div className="form">
                <h2>SIGNUP FORM</h2>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button onClick={handleSubmit}>SignUp</button>
              </div>
            </>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
}

export default AuthForm;
