import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { navLinks } from "../data/portfolioData";
import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-5 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled ? "glass shadow-glow-cyan/20 px-5 py-2" : "px-2 py-1"
        }`}
      >
        <button
          onClick={() => go("home")}
          data-cursor="link"
          className="flex items-center gap-2 font-display text-lg font-bold text-ink"
        >
          <Terminal size={18} className="text-cyan-glow" />
          SUBRAMANI<span className="text-gradient">.SYS</span>
        </button>

        <nav className="hidden md:flex items-center gap-1 font-mono text-sm">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              data-cursor="link"
              className={`relative px-3 py-2 rounded-lg transition-colors ${
                active === link.id ? "text-cyan-glow" : "text-ink-muted hover:text-ink"
              }`}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg bg-cyan-glow/10 border border-cyan-glow/30"
                />
              )}
              <span className="relative">{link.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => go("contact")}
          data-cursor="link"
          className="hidden md:inline-flex font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-lg border border-violet-glow text-violet-soft hover:bg-violet-glow/10 hover:shadow-glow-violet transition-all"
        >
          Hire Me
        </button>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-4 mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1 font-mono text-sm"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className={`text-left px-3 py-2 rounded-lg ${
                  active === link.id ? "text-cyan-glow bg-cyan-glow/10" : "text-ink-muted"
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
