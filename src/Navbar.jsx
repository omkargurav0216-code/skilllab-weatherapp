import React from "react";
import './App.css';

function Navbar() {
  return (
    <>
      <div className="navbar">
        <h2>WEATHER APP</h2>
        <div className="nav-links">
          <span>Weather</span>
          <span>Forecast</span>
          <span>Heatmap</span>
        </div>
      </div>
    </>
  );
}

export default Navbar;
