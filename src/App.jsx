import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CookAtHome from "./pages/CookAtHome";
import About from "./pages/About";
import { Routes, Route } from "react-router-dom";

// Root app shell: global layout + routing
export default function App() {
  return (
    <div
      className="
      min-h-screen flex flex-col
      bg-gray-50 text-gray-900
      dark:bg-gray-950 dark:text-gray-100"
    >
      <Navbar />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cook" element={<CookAtHome />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}
