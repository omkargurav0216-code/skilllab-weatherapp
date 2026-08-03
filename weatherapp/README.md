# Weather App

A modern React weather application that allows users to search for the current weather conditions of any city using the OpenWeatherMap API. The application features a clean glassmorphism-inspired interface, loading indicators, and displays essential weather information in an easy-to-read layout.

---

## Project Overview

The **Weather App** is a React-based application that fetches real-time weather information from the OpenWeatherMap API. Users can search for a city and instantly view its current temperature, weather description, wind speed, humidity, and "feels like" temperature.

The project demonstrates how to integrate external REST APIs into a React application while managing asynchronous data fetching and component state.

---

## What I Learned

While building this project, I gained hands-on experience with:

* Creating reusable React components for a modular application structure.
* Managing application state using the `useState` Hook.
* Handling user input with controlled form elements.
* Responding to user interactions through event handling.
* Making asynchronous API requests using Axios.
* Working with JSON data returned from a REST API.
* Using conditional rendering to display loading states and weather information.
* Converting and formatting API data before displaying it in the UI.
* Building a responsive and visually appealing interface using modern CSS.

---

## Features

* Search weather by city name
* Fetch live weather data using the OpenWeatherMap API
* Display current temperature (converted from Kelvin to Celsius)
* Display the weather icon and description
* Show wind speed, humidity, and feels-like temperature
* Search using the **Search** button or the **Enter** key
* Loading indicator while data is being fetched
* Modern glassmorphism-inspired user interface

---

## Technologies Used

* React
* JavaScript (ES6+)
* Axios
* CSS3
* OpenWeatherMap API

---

## Project Structure

```text
weatherapp/
│
├── src/
│   ├── App.jsx
│   ├── Navbar.jsx
│   ├── Weather.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md
```

---

## Installation

```bash
git clone https://github.com/your-username/skilllab-react-projects.git

cd skilllab-react-projects/weatherapp

npm install
```
### Create a `.env` file

```env
VITE_OPENWEATHERMAP_API_KEY=your_openweathermap_api_key
```
---

## Running the Project

```bash
npm run dev
```

Open the development server in your browser (typically `http://localhost:5173`).

---

## Usage

1. Enter a city name.
2. Click **Search** or press **Enter**.
3. Wait for the weather information to load.
4. View the current weather details for the selected city.

---

## Future Improvements

* Add user-friendly error messages for invalid city names.
* Display a multi-day weather forecast.
* Support temperature unit conversion (°C/°F).
* Add location-based weather using the Geolocation API.
* Include additional weather details such as pressure, visibility, and sunrise/sunset times.

---

## License

This project was developed for educational purposes as part of the **skilllab-react-projects** repository.
