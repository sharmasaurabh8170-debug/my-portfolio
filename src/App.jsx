import Intro from "./components/Intro/Intro.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Hero from "./sections/Hero/Hero.jsx";
import About from "./sections/About/About.jsx";
import Skills from "./sections/Skills/Skills.jsx";
import Projects from "./sections/Projects/Projects.jsx";
import Experience from "./sections/Experience/Experience.jsx";
import Contact from "./sections/Contact/Contact.jsx";
import FloatingContact from "./components/FloatingContact.jsx";

import { useScrollProgress } from "./animations/useScrollProgress.js";
import { useEffect } from "react";

function NotFound() {
  useEffect(() => {
    document.title = "404 — Page Not Found | Saurabh Sharma";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", "The page you requested could not be found. Return to Saurabh Sharma's portfolio.");
  }, []);

  return (
    <main className="not-found-page">
      <span>ERROR / 404</span>
      <h1>LOST IN<br /><em>THE FOREST.</em></h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <a href="/">RETURN TO PORTFOLIO ↗</a>
    </main>
  );
}

export default function App() {
  const isHome = window.location.pathname === "/" || window.location.pathname === "/index.html";
  const progress = useScrollProgress();

  useEffect(() => {
    if (isHome) document.title = "Saurabh Sharma | Software Developer Portfolio";
  }, [isHome]);

  if (!isHome) return <NotFound />;
  const progressPercentage = Math.round(progress * 100);

  return (
    <>
      {/* SKIP NAVIGATION */}
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      {/* SCROLL PROGRESS */}
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercentage}
        style={{
          transform: `scaleX(${progress})`,
        }}
      />

      {/* INTRO ANIMATION */}
      <Intro />

      {/* NAVIGATION */}
      <Navbar />

      {/* MAIN PORTFOLIO CONTENT */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />
      <FloatingContact />
    </>
  );
}
