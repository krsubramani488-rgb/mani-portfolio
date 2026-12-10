import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  "BOOT SEQUENCE INITIATED...",
  "LOADING MODULES :: PYTHON [OK]  JAVASCRIPT [OK]  ML [OK]",
  "MOUNTING PORTFOLIO.SYS...",
  "AUTHENTICATING USER :: SUBRAMANI",
  "ACCESS GRANTED",
];

export default function Loader({ onDone }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (lineIndex < BOOT_LINES.length) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 420);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setExiting(true), 450);
    const t2 = setTimeout(() => onDone(), 1100);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [lineIndex, onDone]);

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="loader"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[100] bg-void flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative w-[88%] max-w-md font-mono text-sm">
            {BOOT_LINES.slice(0, lineIndex).map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`mb-2 ${
                  line.includes("GRANTED") ? "text-cyan-glow" : "text-ink-muted"
                }`}
              >
                <span className="text-violet-glow">&gt;</span> {line}
              </motion.p>
            ))}
            <span className="inline-block w-2 h-4 bg-cyan-glow animate-pulse-glow" />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="wipe"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-gradient-to-b from-cyan-glow/20 via-void to-violet-glow/20 origin-bottom"
        />
      )}
    </AnimatePresence>
  );
}
