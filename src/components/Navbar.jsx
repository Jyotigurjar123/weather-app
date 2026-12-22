
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-800 bg-[#0B1120]/95 backdrop-blur-lg">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2"
          onClick={closeMenu}
        >
          <span className="text-3xl">🌤️</span>

          <span className="text-xl font-bold tracking-wide text-white">
            Weather<span className="text-blue-400">Now</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          <a
            href="/"
            className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
          >
            Home
          </a>

          <a
            href="#forecast"
            className="text-sm font-medium text-gray-300 transition hover:text-white"
          >
            Forecast
          </a>

          <a
            href="#about"
            className="text-sm font-medium text-gray-300 transition hover:text-white"
          >
            About
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-700 p-2 text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-800 bg-[#111B2E] px-5 py-4 md:hidden">

          <div className="flex flex-col gap-4">

            <a
              href="/"
              onClick={closeMenu}
              className="text-sm font-medium text-blue-400"
            >
              Home
            </a>

            <a
              href="#forecast"
              onClick={closeMenu}
              className="text-sm font-medium text-gray-300 hover:text-white"
            >
              Forecast
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="text-sm font-medium text-gray-300 hover:text-white"
            >
              About
            </a>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;
