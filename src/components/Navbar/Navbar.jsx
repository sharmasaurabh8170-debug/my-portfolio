import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const items = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="site-header">

      {/* BRAND */}
      <a
        className="brand"
        href="#top"
        onClick={close}
        aria-label="Saurabh Sharma - Back to top"
      >
        <span className="brand-mark">
          <span>S</span>
           
        </span>

        <span className="brand-copy">
           <span>SAURABH SHARMA </span>
          <small>FRONTEND DEVELOPER</small>
        </span>
      </a>

      {/* MOBILE MENU */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="main-navigation"
      >
        {open ? <X size={25} /> : <Menu size={35} />}
      </button>

      {/* NAVIGATION */}
      <nav
        id="main-navigation"
        className={open ? "nav-links nav-open" : "nav-links"}
        aria-label="Main navigation"
      >
        {items.map(([label, id], index) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={close}
          >
            <small>0{index + 1}</small>
            {label}
          </a>
        ))}

      </nav>

    </header>
  );
}