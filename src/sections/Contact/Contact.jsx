import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolio } from "../../data/portfolio.js";
import "./Contact.css";

export default function Contact() {
  const email = portfolio.email?.trim() || "sharmasaurabh8170@gmail.com";
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent("Internship / Part-Time Opportunity")}`;

  return (
    <section className="contact-section spatial-contact" id="contact">
      <div className="contact-orb contact-orb-one" aria-hidden="true" />
      <div className="contact-orb contact-orb-two" aria-hidden="true" />

      <div className="contact-kicker">
        <i aria-hidden="true" />
        OPEN TO INTERNSHIPS & PART-TIME OPPORTUNITIES
      </div>

      <div className="contact-spatial-panel">
        <div className="contact-panel-top">
          <span>LET'S CONNECT</span>
          <span className="contact-availability"><i /> AVAILABLE TO DISCUSS</span>
        </div>

        <h2>
          LET'S BUILD
          <br />
          SOMETHING <span>MEANINGFUL.</span>
        </h2>

        <p className="contact-description">
          Looking for a frontend developer or an aspiring full-stack developer
          for your team? I would love to hear about your opportunity, project
          or idea.
        </p>

        <div className="contact-actions">
          <a
            className="contact-button"
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Start a conversation with ${portfolio.name} through Gmail`}
          >
            START A CONVERSATION
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="contact-secondary-link" href={`mailto:${email}`}>
            <Mail size={16} /> {email}
          </a>
        </div>

        <div className="contact-social-row">
          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={17} /> LINKEDIN <ArrowUpRight size={14} />
            </a>
          )}
          {portfolio.github && (
            <a href={portfolio.github} target="_blank" rel="noopener noreferrer">
              <Github size={17} /> GITHUB <ArrowUpRight size={14} />
            </a>
          )}
          <span className="contact-location"><MapPin size={15} /> {portfolio.location || "India"}</span>
        </div>
      </div>

      <div className="contact-bottom">
        <p>
          Have an opportunity, a project, or simply want to connect?
          <br />
          My inbox is open.
        </p>
        <span className="contact-hint">GOOD WORK STARTS WITH A CONVERSATION ↗</span>
      </div>
    </section>
  );
}
