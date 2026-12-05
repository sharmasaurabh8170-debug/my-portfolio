import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { portfolio } from "../../data/portfolio.js";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <a className="footer-logo" href="#top" aria-label="Saurabh Sharma, back to top">
        S<span>.</span>
      </a>
      <span className="footer-tagline">DESIGNED & BUILT WITH INTENTION.</span>
      <div className="footer-contact-links">
        {portfolio.phone && <a href={`tel:${portfolio.phone.replace(/[^+\d]/g, "")}`}><Phone size={15} /> <span>{portfolio.phone}</span></a>}
        {portfolio.email && <a href={`mailto:${portfolio.email}`}><Mail size={15} /> <span>{portfolio.email}</span></a>}
      </div>
      <div className="socials" aria-label="Social media links">
        {portfolio.github && <a href={portfolio.github} target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile"><Github size={20} /></a>}
        {portfolio.linkedin && <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile"><Linkedin size={20} /></a>}
      </div>
      <small className="footer-copyright">© {new Date().getFullYear()} {portfolio.name}. ALL RIGHTS RESERVED.</small>
    </footer>
  );
}
