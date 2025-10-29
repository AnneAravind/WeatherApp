
// Weather Now - Simple Weather App for Beginners
// -----------------------------------------------
// This project allows users to search the current weather of any city
// using Open-Meteo API. Written in simple and understandable React code.

import React, { useState } from "react";

function WeatherApp() {
  // State variables to store city name, weather data, and error message
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // Function to fetch weather data from Open-Meteo API
  const getWeather = async () => {
    try {
      // Reset any previous data or error before fetching new data
      setError("");
      setWeather(null);

      // Step 1: Convert city name to coordinates using Open-Meteo's geocoding API
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      // Check if city is found
      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found. Please try again!");
        return;
      }

      // Extract latitude and longitude
      const { latitude, longitude } = geoData.results[0];

      // Step 2: Fetch current weather using coordinates
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      // Update state with fetched weather data
      setWeather(weatherData.current_weather);
    } catch (err) {
      // Handle errors such as network issues or bad responses
      setError("Something went wrong! Please try again later.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold mb-4 text-blue-700">🌤 Weather Now</h1>

      {/* Input box and search button */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-gray-400 p-2 rounded w-64"
        />
        <button
          onClick={getWeather}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Get Weather
        </button>
      </div>

      {/* Display error message if city not found */}
      {error && <p className="text-red-500">{error}</p>}

      {/* Display weather info when available */}
      {weather && (
        <div className="bg-white shadow-md p-6 rounded-lg text-center">
          <h2 className="text-xl font-semibold">Weather in {city}</h2>
          <p>🌡 Temperature: {weather.temperature} °C</p>
          <p>💨 Wind Speed: {weather.windspeed} km/h</p>
          <p>🧭 Wind Direction: {weather.winddirection}°</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
