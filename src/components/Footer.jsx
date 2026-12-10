import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="px-6 md:px-10 py-8 border-t border-white/5">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-cursor="link"
          className="w-10 h-10 rounded-full glass flex items-center justify-center text-cyan-glow hover:shadow-glow-cyan transition-all"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
