import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="06" subtitle="CERTIFICATIONS" title="Certifications & Achievements" />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glow-border p-[1.5px]"
            >
              <div className="rounded-[1.1rem] glass-strong h-full px-4 py-7 text-center flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-violet-glow/10 border border-violet-glow/40 flex items-center justify-center shadow-glow-violet">
                  <Award size={20} className="text-violet-soft" />
                </div>
                <p className="font-mono text-xs text-ink leading-snug">{cert.name}</p>
                {cert.year && (
                  <span className="font-mono text-[10px] text-cyan-glow">{cert.year}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
