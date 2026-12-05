import { ArrowUpRight } from "lucide-react";

import Reveal from "../../components/Reveal.jsx";
import { portfolio } from "../../data/portfolio.js";

import "./Skills.css";

export default function Skills() {
  const skillGroups = portfolio.skills || [];

  return (
    <section className="section skills-section" id="skills">
      {/* HEADING */}
      <div className="skills-heading">
        <Reveal>
          <h2 className="section-heading">
            LOGIC <span> & </span>
            <br />
            CRAFT.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p>
            My toolkit is growing with every project.
            <br />
            I focus on fundamentals and practical learning.
          </p>
        </Reveal>
      </div>

      {/* SKILL GROUPS */}
      <div className="skill-groups">

        {skillGroups.map((group, index) => (
          <Reveal
            key={group.category}
            delay={index * 0.07}
          >
            <article
              className="skill-group"
              aria-label={`${group.category} skills`}
            >
              <span className="skill-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="skill-content">
                <h3>{group.category}</h3>

                <div className="skill-tags">
                  {(group.items || []).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <ArrowUpRight
                className="skill-arrow"
                size={18}
                aria-hidden="true"
              />
            </article>
          </Reveal>
        ))}

        {skillGroups.length === 0 && (
          <p className="private-note">
            SKILLS WILL BE ADDED SOON.
          </p>
        )}

      </div>

    </section>
  );
}