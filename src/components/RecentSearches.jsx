
function RecentSearches({ cities, onSearch, onClear }) {
  if (cities.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Recent Searches
        </h2>

        <button
          onClick={onClear}
          className="text-sm text-red-400 hover:text-red-300"
        >
          Clear History
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => onSearch(city)}
            className="rounded-xl border border-gray-700 bg-[#151F32] px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white"
          >
            📍 {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;
