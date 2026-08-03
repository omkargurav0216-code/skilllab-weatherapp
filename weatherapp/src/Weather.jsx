import React, { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;

  const handleChange = (e) => setCity(e.target.value);

  const fetchWeather = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`,
      );
      console.log(response);

      setWeather(response.data);
    } catch (error) {
      console.log("Error fetching weather:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* MAIN */}
      <div className="main-grid">
        <div className="weather-card">
          {/* SEARCH */}
          <div className="search-row">
            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={handleChange}
              onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            />

            <button onClick={fetchWeather} disabled={loading}>
              {loading ? "Loading..." : "Search"}
            </button>
          </div>

          {/* LOADING STATE */}
          {loading ? (
            <div className="loader-container">
              <div className="loader"></div>
            </div>
          ) : (
            weather && (
              <>
                {/* TOP */}
                <div className="top-section">
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt="icon"
                  />
                  <h1 className="temp">
                    {Math.round(weather.main.temp - 273.15)}°
                  </h1>
                </div>

                {/* LOCATION */}
                <h2>{weather.name}</h2>
                <p className="desc">{weather.weather[0].description}</p>

                <div className="divider" />

                {/* INFO PILLS */}
                <div className="info-grid">
                  <div className="info-pill">
                    <span>Wind</span>
                    <p>{weather.wind.speed} km/h</p>
                  </div>

                  <div className="info-pill">
                    <span>Humidity</span>
                    <p>{weather.main.humidity}%</p>
                  </div>

                  <div className="info-pill">
                    <span>Feels</span>
                    <p>{Math.round(weather.main.feels_like - 273.15)}°</p>
                  </div>
                </div>
              </>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Weather;
