import { Link, NavLink } from "react-router-dom";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header
      className="w-full border-b 
      border-gray-300 dark:border-white/10
      bg-white/80 dark:bg-gray-900/80
      backdrop-blur sticky top-0 z-20"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">

        {/* Logo + brand name */}
        <Link to="/" className="flex items-center gap-2">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl 
            bg-blue-500/10 dark:bg-blue-500/20
            text-lg font-bold text-blue-600 dark:text-blue-400"
          >
            SD
          </span>
          <span className="text-lg font-semibold text-gray-900 dark:text-white">
            SmartDine
          </span>
        </Link>

        {/* Desktop + mobile navigation */}
        <nav className="flex items-center gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-black dark:text-white font-medium"
                  : "hover:text-black dark:hover:text-white"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cook"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-black dark:text-white font-medium"
                  : "hover:text-black dark:hover:text-white"
              }`
            }
          >
            Cook at Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-black dark:text-white font-medium"
                  : "hover:text-black dark:hover:text-white"
              }`
            }
          >
            About
          </NavLink>

          {/* Light/Dark Mode Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="ml-2 rounded-full border 
              border-gray-400 dark:border-gray-600
              bg-gray-100 dark:bg-gray-800
              px-3 py-1 text-[10px] sm:text-xs
              text-gray-700 dark:text-gray-300
              hover:border-blue-500 hover:text-blue-500 
              dark:hover:text-blue-300
              transition"
          >
            {theme === "dark" ? "🔆" : "🌙"}
          </button>

        </nav>
      </div>
    </header>
  );
}
