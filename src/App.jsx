
import React from "react";
import { HashRouter, Routes, Route, Link } from "react-router";
import Home from "./Home.jsx";
import About from "./About.jsx";

function App() {
  return (
    <HashRouter>
      <nav className="navbar">
        <Link to="/" className="navlink">Home</Link>
        <Link to="/about" className="navlink">About us</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
