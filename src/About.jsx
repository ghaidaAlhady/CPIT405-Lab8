import React from "react";
import { Link } from "react-router";

export default function About() {
  return (
    <main className="page about-page">
      <h1>About us</h1>
      <p>
        Welcome to Link Shrinker, a React project created for CPIT405 Lab 8.
        It helps you turn long website links into short, easy-to-share URLs.
      </p>
      <p>
        You can choose your own short code or leave it blank to generate one.
        This project uses React state, event handling, React Router, and the is.gd URL shortening API.
      </p>
      <p><Link to="/">Back to Home</Link></p>
    </main>
  );
}
