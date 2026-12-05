import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import Scene3D from "../../components/Scene3D.jsx";
import { portfolio } from "../../data/portfolio.js";

import "./Hero.css";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 25 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.8,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section className="hero" id="top">

      {/* BACKGROUND GRID */}
      <div className="hero-grid" />

      {/* TOP INFORMATION */}
      <div className="hero-topline">
       
      </div>

      {/* MAIN CONTENT */}
      <div className="hero-content">

        {/* LEFT: INTRODUCTION */}
        <div className="hero-copy">

          <motion.h1 {...fadeUp(1.55)}>
            SAURABH
            <br />
            <span></span>
            <b>SHARMA . </b>
          </motion.h1>

          <motion.p
            className="hero-role"
            {...fadeUp(1.85)}
          >
            {portfolio.role}
          </motion.p>

          <motion.p
            className="hero-description"
            {...fadeUp(2)}
          >
            Turning ideas into digital experiences. I build responsive
            interfaces and explore the engineering behind useful products.
          </motion.p>

          {/* ACTION BUTTONS */}
          <motion.div
            className="hero-actions"
            {...fadeUp(2.1)}
          >
            <a className="button button-gold" href="#projects">
              EXPLORE MY PROJECTS 😉
              <ArrowUpRight size={18} />
            </a>

            <a className="button button-outline" href="#contact">
              CONTACT ME 🤙
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

        </div>

        {/* RIGHT: 3D VISUAL */}
        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            delay: reduceMotion ? 0 : 1.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-label="Interactive 3D portfolio artwork"
        >
          <div className="scene-glow" />

          <Scene3D />

         
        </motion.div>

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="hero-bottom">
        <a
          className="round-link"
          href="#about"
          aria-label="Scroll to About section"
        >
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}