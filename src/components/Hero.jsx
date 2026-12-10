import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, FolderGit2, Send } from "lucide-react";
import { profile } from "../data/portfolioData";

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 1.6);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

const NAME = "Subramani";

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl w-full grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        {/* Left: intro */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="eyebrow mb-5 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse-glow" />
            SYSTEM ONLINE :: AVAILABLE FOR OPPORTUNITIES
          </motion.p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-ink">
            {"Hi, I'm ".split("").map((char, i) => (
              <motion.span
                key={`pre-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.03 }}
              >
                {char}
              </motion.span>
            ))}
            <span className="text-gradient">
              {NAME.split("").map((char, i) => (
                <motion.span
                  key={`name-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.04 }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-5 font-mono text-lg sm:text-xl text-violet-soft h-8"
          >
            <span className="text-ink-muted">&lt;</span> {typed}
            <span className="inline-block w-[2px] h-5 bg-cyan-glow ml-1 align-middle animate-pulse-glow" />
            <span className="text-ink-muted"> /&gt;</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mt-6 max-w-lg text-ink-muted text-base sm:text-lg"
          >
            {profile.tagline}. Based in {profile.location}, building efficient,
            real-world software one line at a time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <button
              onClick={() => go("projects")}
              data-cursor="link"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow text-void font-mono text-sm font-semibold uppercase tracking-wide shadow-glow-cyan hover:scale-105 transition-transform"
            >
              <FolderGit2 size={16} /> View Projects
            </button>
            <a
              href={profile.resumeUrl}
              download
              data-cursor="link"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-glow/50 text-cyan-soft font-mono text-sm font-semibold uppercase tracking-wide hover:bg-cyan-glow/10 hover:shadow-glow-cyan transition-all"
            >
              <Download size={16} /> Download Resume
            </a>
            <button
              onClick={() => go("contact")}
              data-cursor="link"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-glow/50 text-violet-soft font-mono text-sm font-semibold uppercase tracking-wide hover:bg-violet-glow/10 hover:shadow-glow-violet transition-all"
            >
              <Send size={16} /> Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right: HUD profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="glow-border p-[2px]">
            <div className="relative rounded-[1.25rem] glass-strong p-7 overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-cyan-glow/10 to-transparent animate-scan pointer-events-none" />

              <div className="flex items-center justify-between font-mono text-[10px] text-ink-faint mb-6">
                <span>ID :: DEV-2026</span>
                <span className="text-cyan-glow">● LIVE</span>
              </div>

              <div className="mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-cyan-glow/20 to-violet-glow/20 border border-cyan-glow/40 flex items-center justify-center font-display text-5xl text-ink shadow-glow-cyan">
                {profile.initials}
              </div>

              <h3 className="mt-5 text-center font-display text-xl text-ink">{profile.name}</h3>
              <p className="text-center font-mono text-xs text-ink-muted mt-1">
                Full-Stack &amp; ML Aspirant
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-center">
                  <p className="text-cyan-glow">BCA</p>
                  <p className="text-ink-faint">Class of '26</p>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-center">
                  <p className="text-violet-soft">Tamil Nadu</p>
                  <p className="text-ink-faint">India</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-5 glass rounded-xl px-3 py-2 font-mono text-[11px] text-cyan-glow shadow-glow-cyan"
          >
            &lt;/&gt; clean code
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-5 -right-3 glass rounded-xl px-3 py-2 font-mono text-[11px] text-violet-soft shadow-glow-violet"
          >
            ML ready
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => go("about")}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-ink-faint hover:text-cyan-glow"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  );
}
