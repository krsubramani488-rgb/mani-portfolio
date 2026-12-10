import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Send, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="08" subtitle="GET_IN_TOUCH" title="Let's Build Something" />

        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <a
              href={`mailto:${profile.email}`}
              data-cursor="link"
              className="flex items-center gap-4 glass rounded-xl p-4 hover:border-cyan-glow/50 hover:shadow-glow-cyan transition-all"
            >
              <Mail size={18} className="text-cyan-glow" />
              <span className="font-mono text-sm text-ink break-all">{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              data-cursor="link"
              className="flex items-center gap-4 glass rounded-xl p-4 hover:border-cyan-glow/50 hover:shadow-glow-cyan transition-all"
            >
              <Phone size={18} className="text-cyan-glow" />
              <span className="font-mono text-sm text-ink">{profile.phone}</span>
            </a>
            <div className="flex items-center gap-4 glass rounded-xl p-4">
              <MapPin size={18} className="text-cyan-glow" />
              <span className="font-mono text-sm text-ink">{profile.location}</span>
            </div>

            <div className="flex gap-3 pt-2">
              {[
                { Icon: Github, href: profile.github },
                { Icon: Linkedin, href: profile.linkedin },
                { Icon: Instagram, href: profile.instagram },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="w-11 h-11 rounded-xl glass flex items-center justify-center text-ink-muted hover:text-cyan-glow hover:border-cyan-glow/50 hover:shadow-glow-cyan transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="glass-strong rounded-2xl p-7 space-y-4"
          >
            <div>
              <label className="font-mono text-xs text-ink-faint uppercase tracking-wider">
                Name
              </label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-ink outline-none focus:border-cyan-glow focus:shadow-glow-cyan transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-ink-faint uppercase tracking-wider">
                Email
              </label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-ink outline-none focus:border-cyan-glow focus:shadow-glow-cyan transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-ink-faint uppercase tracking-wider">
                Message
              </label>
              <textarea
                required
                rows={4}
                name="message"
                value={form.message}
                onChange={handleChange}
                className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-ink outline-none focus:border-cyan-glow focus:shadow-glow-cyan transition-all resize-none"
                placeholder="Let's talk about..."
              />
            </div>
            <motion.button
              type="submit"
              data-cursor="link"
              whileTap={{ scale: 0.96 }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow text-void font-mono text-sm font-semibold uppercase tracking-wide hover:shadow-glow-cyan transition-all"
            >
              {sent ? (
                <>
                  <Check size={16} /> Message Ready
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </motion.button>
            <p className="text-center font-mono text-[10px] text-ink-faint">
              Opens your email client with the message pre-filled.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
