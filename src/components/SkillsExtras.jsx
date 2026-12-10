import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { softSkills, languages } from "../data/portfolioData";

export default function SkillsExtras() {
  return (
    <section id="skills-extra" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-5xl grid md:grid-cols-[1.3fr_0.7fr] gap-14">
        <div>
          <SectionHeading index="07" subtitle="SOFT_SKILLS" title="Beyond the Code" />
          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                animate={{ y: [0, -6, 0] }}
                style={{ animationDelay: `${i * 0.3}s` }}
                className="font-mono text-sm px-4 py-2.5 rounded-full glass text-ink hover:text-cyan-glow hover:border-cyan-glow/50 hover:shadow-glow-cyan transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-3">LANGUAGES</p>
          <h3 className="font-display text-2xl text-ink mb-8">Communication</h3>
          <div className="space-y-6">
            {languages.map((lang, i) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="flex justify-between font-mono text-sm mb-2">
                  <span className="text-ink">{lang.name}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.level}%` }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-glow to-signal shadow-glow-violet"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
