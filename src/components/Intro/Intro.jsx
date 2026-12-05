import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";
import "./Intro.css";

export default function Intro() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, reduceMotion ? 500 : 1600);

    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-screen"
          role="presentation"
          initial={{ opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: "-100%" }
          }
          transition={{
            duration: reduceMotion ? 0.2 : 0.8,
            ease: [0.76, 0, 0.24, 1]
          }}
        >
          <div className="intro-word-wrap">
            <motion.h1
              initial={
                reduceMotion
                  ? { opacity: 1 }
                  : { y: 70, opacity: 0 }
              }
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              PORT<span>FOLIO</span>
            </motion.h1>

            <div className="intro-progress">
              <motion.i
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.2,
                  ease: "easeInOut"
                }}
              />
            </div>
          </div>

          <span className="intro-caption">
            SAURABH SHARMA / {new Date().getFullYear()}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}