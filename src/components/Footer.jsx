
function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-800 bg-[#080E1B]">

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            🌤️ Weather<span className="text-blue-400">Now</span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Get accurate weather updates, hourly forecasts
            and weather information for cities around the world.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white">
            Quick Links
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">

            <a href="/" className="transition hover:text-blue-400">
              Home
            </a>

            <a href="#forecast" className="transition hover:text-blue-400">
              Forecast
            </a>

            <a href="#about" className="transition hover:text-blue-400">
              About
            </a>

          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white">
            Weather Updates
          </h3>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            Stay updated with current weather conditions
            and plan your day accordingly.
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 px-5 py-5 text-center">

        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} WeatherNow.
          All rights reserved.
        </p>

        <p className="mt-2 text-xs text-gray-600">
          Powered by WeatherAPI
        </p>

      </div>

    </footer>
  );
}

export default Footer;
