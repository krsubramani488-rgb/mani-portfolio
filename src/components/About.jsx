import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import AnimatedCounter from "./AnimatedCounter";
import { about } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" subtitle="WHO_AM_I" title="About Me" />

        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-lg sm:text-xl leading-relaxed text-ink-muted"
          >
            {about.description}
          </motion.p>

          <div className="grid grid-cols-3 gap-4">
            {about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl px-3 py-6 text-center hover:shadow-glow-cyan hover:-translate-y-1 transition-all"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink-faint leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
