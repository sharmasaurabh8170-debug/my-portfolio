import { useState } from "react";
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  X,
} from "lucide-react";

import "./FloatingContact.css";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const email = "sharmasaurabh8170@gmail.com";
  const whatsapp = "https://wa.me/919217733403";

  const gmail =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return (
    <div className="floating-contact">

      {isOpen && (
        <div className="contact-popup">

          <div className="contact-popup-header">
            <div>
              <span>HAVE A PROJECT IN MIND?</span>
              <h3>Let's talk.</h3>
            </div>

            <button
              className="popup-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close contact options"
            >
              <X size={18} />
            </button>
          </div>

          <p className="contact-popup-description">
            Choose your preferred way to connect with me.
          </p>

          {/* GMAIL */}

          <a
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-option gmail-option"
          >
            <span className="contact-option-icon">
              <Mail size={19} />
            </span>

            <span className="contact-option-text">
              <strong>Gmail</strong>
              <small>Send me an email</small>
            </span>

            <ArrowUpRight size={18} />
          </a>

          {/* WHATSAPP */}

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-option whatsapp-option"
          >
            <span className="contact-option-icon">
              <MessageCircle size={19} />
            </span>

            <span className="contact-option-text">
              <strong>WhatsApp</strong>
              <small>Let's chat directly</small>
            </span>

            <ArrowUpRight size={18} />
          </a>

          <div className="contact-popup-footer">
            AVAILABLE FOR OPPORTUNITIES
            <span className="availability-dot" />
          </div>

        </div>
      )}

      {/* FLOATING BUTTON */}

      <button
        className={`floating-contact-button ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={
          isOpen ? "Close contact options" : "Open contact options"
        }
      >
        {isOpen ? (
          <X size={19} />
        ) : (
          <MessageCircle size={19} />
        )}

        <span>{isOpen ? "CLOSE" : "LET'S CONNECT"}</span>

        {!isOpen && <ArrowUpRight size={17} />}
      </button>

    </div>
  );
}