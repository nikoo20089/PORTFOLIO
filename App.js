import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>MyPortfolio</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="section">
        <h1>Hello, I'm Nikhil 👋</h1>
        <p>Frontend Developer | BCA Student</p>
        <p>LANGUAGES:C, C++, JAVA</p>
        <p>DATABASE: MYSQL</p>
        <p>FRONTEND: HTML, CSS, JS, REACT.JS</p>
        <p>BACKEND: NODE.JS, PHP</p>
        <p></p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="card">
          <h3>Movie Review App</h3>
          <p>React app with search and ratings</p>
        </div>
        <div className="card">
          <h3>StudyMate</h3>
          <p>AI tool for summarizing YouTube videos</p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: gaikwadnikhil0208@gmail.com</p>
      </section>
    </div>
  );
}

export default App;