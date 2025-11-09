import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import logo from "./assets/logo.png";
import collegePhoto from "./assets/images.jpeg";

import About from "./pages/About";
import Courses from "./pages/Courses";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import FormPage from "./pages/FormPage";

import ComputerScience from "./pages/courses/ComputerScience";
import CivilEngineering from "./pages/courses/CivilEngineering";
import Mechanical from "./pages/courses/Mechanical";
import AIML from "./pages/courses/AIML";
import ChemicalEngineering from "./pages/courses/ChemicalEngineering";
import Electronics from "./pages/courses/Electronics";

function App() {
  const [hoveredNav, setHoveredNav] = useState(null);

  const theme = {
    primary: "#4da6ff",
    dark: "#0059b3",
    light: "#e6f3ff",
  };

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", textAlign: "center" }}>
      <header
        style={{
          backgroundColor: theme.dark,
          color: "white",
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img src={logo} alt="Logo" style={{ height: "60px" }} />
          <h2>D. Y. Patil College of Engineering</h2>
        </div>
        <nav style={{ display: "flex", gap: "20px" }}>
          {[
            { id: "home", label: "Home", path: "/" },
            { id: "about", label: "About", path: "/about" },
            { id: "courses", label: "Courses", path: "/courses" },
            { id: "events", label: "Events", path: "/events" },
            { id: "contact", label: "Contact", path: "/contact" },
          ].map(({ id, label, path }) => (
            <Link
              key={id}
              to={path}
              style={{
                color: hoveredNav === id ? theme.primary : "#fff",
                textDecoration: "none",
                fontWeight: 600,
              }}
              onMouseEnter={() => setHoveredNav(id)}
              onMouseLeave={() => setHoveredNav(null)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <div style={{ padding: "40px" }}>
              <img
                src={collegePhoto}
                alt="Campus"
                style={{ width: "80%", borderRadius: "12px" }}
              />
              <h1>Empowering Students for Tomorrow</h1>
              <p>A legacy of excellence, innovation, and leadership in education.</p>
              <Link to="/apply">
                <button
                  style={{
                    marginTop: "20px",
                    backgroundColor: theme.primary,
                    color: "white",
                    padding: "12px 30px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  Apply Now
                </button>
              </Link>
            </div>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/apply" element={<FormPage />} />
        <Route path="/courses/computer-science" element={<ComputerScience />} />
        <Route path="/courses/civil-engineering" element={<CivilEngineering />} />
        <Route path="/courses/mechanical" element={<Mechanical />} />
        <Route path="/courses/ai-ml" element={<AIML />} />
        <Route path="/courses/chemical-engineering" element={<ChemicalEngineering />} />
        <Route path="/courses/electronics" element={<Electronics />} />
      </Routes>

      <footer
        style={{
          backgroundColor: theme.dark,
          color: "#fff",
          padding: "10px",
          marginTop: "40px",
        }}
      >
        © {new Date().getFullYear()} D. Y. Patil College of Engineering, Kolhapur.
      </footer>
    </div>
  );
}

export default App;
