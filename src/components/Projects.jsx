import { motion } from "framer-motion";
import { Github, ExternalLink, ChevronRight, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { project } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="04" subtitle="FEATURED_BUILD" title="Project Showcase" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="glow-border p-[2px]"
        >
          <div className="rounded-[1.25rem] glass-strong p-7 sm:p-10">
            <p className="eyebrow mb-2">ML &middot; NLP &middot; PYTHON</p>
            <h3 className="font-display text-2xl sm:text-3xl text-ink mb-4">{project.title}</h3>

            <div className="mb-8">
              <p className="font-mono text-xs uppercase tracking-wider text-violet-soft mb-2">
                Problem Statement
              </p>
              <p className="text-ink-muted leading-relaxed">{project.problem}</p>
            </div>

            <div className="mb-9 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/5 border border-cyan-glow/25 text-cyan-soft"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Workflow diagram */}
            <div className="mb-9">
              <p className="font-mono text-xs uppercase tracking-wider text-violet-soft mb-4">
                Workflow
              </p>
              <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
                {project.workflow.map((step, i) => (
                  <div key={step} className="flex items-center gap-2 shrink-0">
                    <div className="font-mono text-xs sm:text-sm px-4 py-2.5 rounded-xl bg-white/5 border border-violet-glow/30 text-ink hover:border-cyan-glow hover:shadow-glow-cyan transition-all">
                      <span className="text-cyan-glow mr-1.5">0{i + 1}</span>
                      {step}
                    </div>
                    {i < project.workflow.length - 1 && (
                      <ChevronRight size={16} className="text-ink-faint shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-9">
              <p className="font-mono text-xs uppercase tracking-wider text-violet-soft mb-3">
                Results
              </p>
              <ul className="space-y-2">
                {project.results.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-ink-muted text-sm">
                    <CheckCircle2 size={16} className="text-cyan-glow mt-0.5 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-ink font-mono text-sm hover:border-cyan-glow hover:shadow-glow-cyan transition-all"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow text-void font-mono text-sm font-semibold hover:scale-105 transition-transform"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
