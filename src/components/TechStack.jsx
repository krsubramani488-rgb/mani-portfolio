import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { techStack } from "../data/portfolioData";

function SkillBar({ name, level, delay }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between font-mono text-xs mb-1.5">
        <span className="text-ink">{name}</span>
        <span className="text-cyan-glow">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-glow to-violet-glow shadow-glow-cyan"
        />
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" subtitle="TECH_STACK" title="Tools of the Trade" />

        <div className="grid sm:grid-cols-2 gap-6">
          {techStack.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="glass rounded-2xl p-6 hover:border-cyan-glow/40 hover:shadow-glow-cyan/50 transition-all"
            >
              <p className="eyebrow mb-5">{group.category}</p>
              {group.items.map((item, i) => (
                <SkillBar key={item.name} {...item} delay={i * 0.08} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
