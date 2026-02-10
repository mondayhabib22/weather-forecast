import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Header from "./Header";
import SearchBar from "./SearchBar";
import TodayCard from "./TodayCard";
import StatsGrid from "./StatsGrid";
import DailyForecast from "./DailyForecast";
import HourlyForecast from "./HourlyForecast";

const API_KEY = "ae47ea9cc5851397b12729afc7e0253f";

export default function WeatherIndex() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState("metric");
  const [theme, setTheme] = useState("dark");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [notification, setNotification] = useState(null);

  const fetchWeatherData = useCallback(
    async (cityName) => {
      setLoading(true);
      setError(null);
      try {
        const weatherResponse = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=${units}&appid=${API_KEY}`,
        );
        setWeatherData(weatherResponse.data);

        const forecastResponse = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=${units}&appid=${API_KEY}`,
        );
        setForecastData(forecastResponse.data);
      } catch (err) {
        setError("Failed to fetch weather data. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [units],
  );

  useEffect(() => {
    fetchWeatherData("Lagos");
  }, [fetchWeatherData]);

  const handleSearch = (searchCity) => {
    if (searchCity.trim()) {
      fetchWeatherData(searchCity);
    }
  };

  const handleUnitsChange = (newUnits) => {
    setUnits(newUnits);
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    if (notificationsEnabled) {
      showNotification(`Switched to ${newTheme === "dark" ? "Dark" : "Light"} Mode`);
    }
  };

  const handleNotificationsChange = () => {
    setNotificationsEnabled(!notificationsEnabled);
    if (!notificationsEnabled) {
      showNotification("Notifications enabled");
    }
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const bgColor = theme === "dark" ? "bg-[hsl(243,96%,9%)]" : "bg-gray-100";
  const textColor = theme === "dark" ? "text-white" : "text-gray-900";

  return (
    <div className={`${bgColor} min-h-screen px-4 sm:px-8`}>
      <Header
        onCitySelect={handleSearch}
        theme={theme}
        onThemeChange={handleThemeChange}
        notificationsEnabled={notificationsEnabled}
        onNotificationsChange={handleNotificationsChange}
      />

      {notification && (
        <div className="fixed top-4 right-4 bg-[hsl(233,67%,56%)] text-white px-4 py-3 rounded-lg shadow-lg animate-pulse">
          {notification}
        </div>
      )}

      <main className="flex flex-col items-center justify-center mt-4 sm:mt-10 w-full">
        <div className="flex justify-between items-center w-full">
          <h1 className={`${textColor} text-3xl font-bold`}>
            How's the sky looking today?
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => handleUnitsChange("metric")}
              className={`px-4 py-2 rounded-lg font-semibold ${
                units === "metric"
                  ? "bg-[hsl(233,67%,56%)] text-white"
                  : "bg-[hsl(243,27%,20%)] text-white hover:bg-[hsl(243,23%,30%)]"
              }`}
            >
              °C
            </button>
            <button
              onClick={() => handleUnitsChange("imperial")}
              className={`px-4 py-2 rounded-lg font-semibold ${
                units === "imperial"
                  ? "bg-[hsl(233,67%,56%)] text-white"
                  : "bg-[hsl(243,27%,20%)] text-white hover:bg-[hsl(243,23%,30%)]"
              }`}
            >
              °F
            </button>
          </div>
        </div>

        <SearchBar onSearch={handleSearch} />

        {error && <p className="text-red-500 mt-4">{error}</p>}

        {loading && <p className="text-white mt-4">Loading...</p>}

        {weatherData && (
          <div className="flex flex-col lg:flex-row justify-between w-full gap-4 max-w-6xl mx-auto">
            <div className="flex-1">
              <TodayCard weatherData={weatherData} units={units} />
              <StatsGrid weatherData={weatherData} units={units} />
              <DailyForecast forecastData={forecastData} units={units} />
            </div>

            <div className="mt-6 lg:mt-0">
              <HourlyForecast forecastData={forecastData} units={units} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
