import {
  ArrowUpRight,
  Github,
  ExternalLink,
} from "lucide-react";

import Reveal from "../../components/Reveal.jsx";
import { portfolio } from "../../data/portfolio.js";

import calculatorImage from "../../assets/projects/calculator.webp";
import triveniImage from "../../assets/projects/triveni.webp";
import graminImage from "../../assets/projects/graminconnect.webp";
import skillbridgeImage from "../../assets/projects/skillbridge.webp";
import dtsImage from "../../assets/projects/dts-classes.webp";
import shopsphereImage from "../../assets/projects/shopsphere.webp";

import "./Projects.css";

/* =================================
   PROJECT SCREENSHOTS
================================= */

const projectImages = {
  calculator: calculatorImage,
  triveni: triveniImage,
  gramin: graminImage,
  skillbridge: skillbridgeImage,
  dts: dtsImage,
  shopsphere: shopsphereImage,
};

/* =================================
   PROJECT ARTWORK
================================= */

function ProjectArtwork({ visual = "portfolio", name }) {
  const image = projectImages[visual];

  return (
    <div className={`project-art ${visual}`}>

      {image ? (
        <img
          src={image}
          alt={`${name} website preview`}
          className="project-preview-image"
          loading="lazy"
        />
      ) : (
        <div className="project-placeholder">
          <h3>{name}</h3>

          <div className="placeholder-orbit" />
        </div>
      )}

      <div className="project-image-overlay">
        <span>PROJECT PREVIEW</span>
        <ArrowUpRight size={22} />
      </div>

    </div>
  );
}

/* =================================
   PROJECT CARD
================================= */

function ProjectCard({ project, index }) {
  const hasLinks = Boolean(
    project.liveUrl || project.codeUrl
  );

  return (
    <article className={`project-card ${index % 2 === 1 ? "project-card-reverse" : ""}`}>

      {/* PROJECT VISUAL */}

      <ProjectArtwork
        visual={project.visual}
        name={project.name}
      />

      {/* PROJECT INFORMATION */}

      <div className="project-info spatial-project-info">

        <div className="project-meta">
          <span className="project-number">
            {project.number} / {project.type}
          </span>

          <span className="project-index">
            0{index + 1}
          </span>
        </div>

        <h3>{project.name}</h3>

        <p className="project-description">
          {project.description}
        </p>

        {/* PROJECT ROLE */}

        {project.role && (
          <span className="project-role">
            {project.role}
          </span>
        )}

        {/* TECHNOLOGIES */}

        {project.stack?.length > 0 && (
          <div className="project-tags">
            {project.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        {/* PROJECT LINKS */}

        <div className="project-links">

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} live project`}
            >
              LIVE PREVIEW
              <ExternalLink size={16} />
            </a>
          )}

          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code`}
            >
              SOURCE CODE
              <Github size={16} />
            </a>
          )}

          {!hasLinks && (
            <span className="private-note">
              COLLABORATIVE PROJECT
            </span>
          )}

        </div>

      </div>

    </article>
  );
}

/* =================================
   PROJECTS SECTION
================================= */

export default function Projects() {
  const projects = portfolio.projects || [];

  return (
    <section
      className="section projects-section"
      id="projects"
    >
      {/* HEADING */}

      <div className="projects-heading">

        <Reveal>
          <div>

            <h2 className="section-heading">
              MY 
              <br />
              <span>PROJECTS.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="projects-intro">

            <span className="projects-count">
            </span>

            <p>
              Selected digital experiences, experiments and products.
              Each project is a step in learning to design, build and
              ship useful software.
            </p>

            <a href="#contact" className="projects-contact-link">
              HAVE A PROJECT IN MIND? LET'S CONNECT.
              <ArrowUpRight size={20} />
            </a>

          </div>
        </Reveal>

      </div>

      {/* PROJECT LIST */}

      <div className="project-list">

        {projects.map((project, index) => (
          <Reveal
            key={project.number || project.name}
            delay={index * 0.07}
          >
            <ProjectCard
              project={project}
              index={index}
            />
          </Reveal>
        ))}

        {projects.length === 0 && (
          <p className="private-note">
            More work will be shared here as it is completed.
          </p>
        )}

      </div>

      {/* BOTTOM NOTE */}

      <div className="projects-bottom">

        <span>
          DESIGNED TO SOLVE . BUILT TO IMPROVE.
        </span>

        <span>
          MORE EXPERIMENTS COMING SOON
          <ArrowUpRight size={14} />
        </span>

      </div>

    </section>
  );
}