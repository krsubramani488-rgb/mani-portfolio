import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="03" subtitle="TIMELINE" title="Experience" />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[10px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-glow via-violet-glow to-signal shadow-glow-cyan" />

          {experience.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full bg-void border-2 border-cyan-glow shadow-glow-cyan" />

              <div className="glass rounded-2xl p-6 hover:-translate-y-1 hover:shadow-glow-violet transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs px-3 py-1 rounded-full border border-violet-glow/40 text-violet-soft">
                    {item.year}
                  </span>
                  <Briefcase size={16} className="text-cyan-glow" />
                </div>
                <h3 className="font-display text-lg text-ink">{item.title}</h3>
                <p className="font-mono text-sm text-cyan-glow mt-1 mb-4">{item.org}</p>
                <ul className="space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-ink-muted text-sm">
                      <span className="text-violet-glow mt-1">▸</span> {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
