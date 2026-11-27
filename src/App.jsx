import React from "react";
import { BrowserRouter, HashRouter, Link, NavLink, Route, Routes } from "react-router";
import Home from "./Home.jsx";
import About from "./About.jsx";

// CodeSandbox/Vite uses BrowserRouter, as taught in class.
// The prebuilt browser-only preview uses HashRouter for nested static-file links.
const Router = window.__LAB8_STATIC_PREVIEW__ ? HashRouter : BrowserRouter;

export default function App() {
  return (
    <Router>
      <nav className="navbar" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => isActive ? "navlink active" : "navlink"}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "navlink active" : "navlink"}>
          About us
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<main className="page"><h1>Page not found</h1><Link to="/">Go Home</Link></main>} />
      </Routes>
    </Router>
  );
}
