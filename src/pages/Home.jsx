
import { useState, useEffect, useCallback } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CurrentWeather from "../components/CurrentWeather";
import WeatherDetails from "../components/WeatherDetails";
import HourlyForecast from "../components/HourlyForecast";
import WeeklyForecast from "../components/WeeklyForecast";
import LoadingSkeleton from "../components/LoadingSkeleton";
import RecentSearches from "../components/RecentSearches";
import Footer from "../components/Footer";
import { GetWeather } from "../services/WeatherApi";

function Home() {
  // Weather data
  const [weather, setWeather] = useState(null);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Last searched city
  const [lastCity, setLastCity] = useState("Delhi, India");

  // Temperature unit
  const [unit, setUnit] = useState("C");

  // Recent search history
  const [recentCities, setRecentCities] = useState(() => {
    try {
      const saved = localStorage.getItem("recentCities");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Fetch weather
  const fetchWeather = useCallback(async (city) => {
    const trimmedCity = String(city || "").trim();

    if (!trimmedCity) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Fix Delhi location issue
      const searchCity =
        trimmedCity.toLowerCase() === "delhi"
          ? "Delhi, India"
          : trimmedCity;

      setLastCity(searchCity);

      // API call
      const data = await GetWeather(searchCity);

      setWeather(data);

      // Save recent search
      const newCity =
        data.location.name + ", " + data.location.country;

      setRecentCities((prevCities) => [
        newCity,
        ...prevCities.filter(
          (city) => city.toLowerCase() !== newCity.toLowerCase()
        ),
      ].slice(0, 5));

    } catch (error) {
      console.error(
        "Weather Error:",
        error.response?.data || error
      );

      const errorMessage =
        error.response?.data?.error?.message;

      setError(
        errorMessage ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Save recent searches whenever they change
  useEffect(() => {
    localStorage.setItem(
      "recentCities",
      JSON.stringify(recentCities)
    );
  }, [recentCities]);

  // Load default weather
  useEffect(() => {
    fetchWeather("Delhi, India");
  }, [fetchWeather]);

  // Retry last search
  const handleRetry = () => {
    fetchWeather(lastCity);
  };

  // Clear recent search history
  const handleClearHistory = () => {
    setRecentCities([]);
    localStorage.removeItem("recentCities");
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white">

      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

        {/* Page Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Weather Forecast
          </h1>

          <p className="mt-3 text-gray-400">
            Get real-time weather updates for any city.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar
          onSearch={fetchWeather}
          loading={loading}
        />

        {/* Temperature Toggle */}
        <div className="mt-5 flex justify-center">
          <button
            onClick={() =>
              setUnit(unit === "C" ? "F" : "C")
            }
            className="rounded-xl border border-gray-700 bg-[#151F32] px-5 py-2 text-sm font-semibold transition hover:border-blue-500"
          >
            °C / °F

            <span className="ml-2 text-blue-400">
              {unit === "C" ? "°C" : "°F"}
            </span>
          </button>
        </div>

        {/* Recent Searches */}
        <RecentSearches
          cities={recentCities}
          onSearch={fetchWeather}
          onClear={handleClearHistory}
        />

        {/* Loading Skeleton */}
        {loading && !weather && (
          <LoadingSkeleton />
        )}

        {/* Updating Message */}
        {loading && weather && (
          <p className="mt-6 text-center text-blue-400">
            Updating weather...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-center">

            <h3 className="text-lg font-semibold text-red-400">
              Unable to Load Weather
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              {error}
            </p>

            <button
              onClick={handleRetry}
              disabled={loading}
              className="mt-4 rounded-xl bg-red-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-600 disabled:opacity-50"
            >
              Try Again
            </button>

          </div>
        )}

        {/* Weather Information */}
        {weather && (
          <div
            id="forecast"
            className="mt-8 space-y-6 scroll-mt-24 sm:mt-10 sm:space-y-8"
          >
            <CurrentWeather weather={weather} unit={unit} />

            <WeatherDetails weather={weather} unit={unit} />

            <HourlyForecast weather={weather} unit={unit} />

            <WeeklyForecast weather={weather} unit={unit} />
          </div>
        )}

        {/* About Section */}
        <section
          id="about"
          className="mt-16 border-t border-gray-800 pt-8 text-center"
        >
          <h2 className="text-2xl font-bold">
            About WeatherNow
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-400">
            WeatherNow helps you check current weather conditions,
            hourly forecasts and upcoming weather updates for
            different cities around the world.
          </p>
        </section>

        <Footer />

      </main>
    </div>
  );
}

export default Home;
