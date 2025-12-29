// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection"; // <-- correct path

// Pages
import Cart from "./components/Cart"; // <-- correct path, assuming Cart is in src/pages

function App() {
  return (
    <BrowserRouter>
      {/* Shared Navbar */}
      <Navbar />

      {/* Route-specific content */}
      <Routes>
        {/* Home page shows HeroSection */}
        <Route path="/" element={<HeroSection />} />

        {/* Cart page shows Cart content */}
        <Route path="/cart" element={<Cart />} />
      </Routes>

      {/* Shared Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
