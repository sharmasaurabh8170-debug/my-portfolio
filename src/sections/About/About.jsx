import { ArrowUpRight } from "lucide-react";
import Reveal from "../../components/Reveal.jsx";
import { portfolio } from "../../data/portfolio.js";
import "./About.css";

export default function About() {
  return (
    <section className="section about-section" id="about">

      {/* MAIN CONTENT */}
      <div className="about-layout">

        {/* LEFT: HEADING */}
        <Reveal>
          <h2 className="section-heading">
            CURIOUS
            <br />
            BY <span>NATURE.</span>
            <br />
            BUILDER
            <br />
            BY  <span> CHOICE . </span>
          </h2>
        </Reveal>

        {/* RIGHT: INTRODUCTION */}
        <Reveal delay={0.12}>
          <div className="about-copy">

            <p className="lead-copy">
              {portfolio.intro}
            </p>

            <p className="body-copy">
              I am currently studying Bachelor of Computer Applications 
              and strengthening my foundations in programming, frontend
              development and software engineering. I believe in learning
              by building, experimenting with ideas and continuously
              improving my work.
            </p>

            <a className="text-link" href="#experience">
              EXPLORE MY JOURNEY
              <ArrowUpRight size={17} />
            </a>

          </div>
        </Reveal>

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="about-foot">

        <span>
        </span>
      </div>

    </section>
  );
}