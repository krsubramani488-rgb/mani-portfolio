import { motion } from "framer-motion";

export default function SectionHeading({ index, title, subtitle, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <p className="eyebrow mb-3">
        <span className="text-violet-glow">SECTION_{index}</span>{" "}
        <span className="text-ink-faint">::</span> {subtitle || "SUBRAMANI.SYS"}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
        {title}
      </h2>
      <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-cyan-glow via-violet-glow to-signal rounded-full" />
    </motion.div>
  );
}
