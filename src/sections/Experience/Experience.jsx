import Reveal from "../../components/Reveal.jsx";
import { portfolio } from "../../data/portfolio.js";
import "./Experience.css";

export default function Experience() {
  const journey = portfolio?.journey || [];

  return (
    <section
      className="section experience-section"
      id="experience"
    >
      <div className="experience-layout">

        {/* LEFT SIDE */}
        <Reveal>
          <div className="experience-content">
            <h2 className="section-heading">
              ALWAYS
              <br />
              <span>In The</span>
              <br />
              MAKING<span> </span>
            </h2>

            <p className="experience-intro">
              A learning journey shaped by curiosity, practice and
              building things that solve real-world problems.
            </p>
          </div>
        </Reveal>

        {/* RIGHT SIDE: TIMELINE */}
        <div className="timeline">
          {journey.map((step, index) => (
            <Reveal
              key={step.label || index}
              delay={index * 0.07}
            >
              <article className="timeline-item">
                <span
                  className="timeline-dot"
                  aria-hidden="true"
                />

                <span className="timeline-label">
                  {String(index + 1).padStart(2, "0")} / {step.label}
                </span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            </Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}