import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="05" subtitle="EDUCATION" title="Academic Background" />

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass rounded-2xl p-7 hover:-translate-y-1 hover:shadow-glow-cyan transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-glow/10 border border-cyan-glow/30 flex items-center justify-center mb-5">
                <GraduationCap size={20} className="text-cyan-glow" />
              </div>
              <h3 className="font-display text-lg text-ink leading-snug">{edu.degree}</h3>
              <p className="text-ink-muted mt-2">{edu.institution}</p>
              <p className="font-mono text-xs text-violet-soft mt-1">{edu.affiliation}</p>
              <p className="font-mono text-xs text-ink-faint mt-4 inline-block px-3 py-1 rounded-full border border-white/10">
                {edu.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
