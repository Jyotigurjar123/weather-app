
import { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city.trim());
    setCity("");
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onSearch(`${latitude},${longitude}`);
      },
      (error) => {
        alert("Unable to get your location. Please allow location access.");
        console.error(error);
      }
    );
  };

  return (
    <div className="mx-auto mt-8 max-w-xl">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          className="w-full min-w-0 rounded-xl border border-gray-700 bg-[#151F32] px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <button
          type="submit"
          disabled={loading}
          className="transition duration-200 hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Search
        </button>
      </form>

      <button
        type="button"
        onClick={handleLocation}
        disabled={loading}
        className="mt-3 w-full rounded-xl border border-gray-700 px-5 py-3 text-sm text-gray-300 transition hover:bg-[#151F32] disabled:opacity-50"
      >
        📍 Use My Location
      </button>
    </div>
  );
}

export default SearchBar;
