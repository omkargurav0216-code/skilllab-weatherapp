import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand" data-bs-theme="dark">
        <div className="container-fluid ">
          <Link className="navbar-brand" to="/">
            MusicApp
          </Link>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/home">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/music">
                  Music
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <form className="container-fluid justify-content-end">
    <button className="btn btn-sm btn-outline-secondary" type="button"><Link className="nav-link" to="/">LOGIN</Link></button>
  </form>
      </nav>
    </>
  );
}

export default Navbar;
