import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";

export function About() {
  const { profile } = portfolio;

  return (
    <section id="about" className="scroll-mt-16 border-b border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
            04 / About
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">About</h2>
          <div className="mt-8 max-w-3xl space-y-5 text-[15px] leading-7 text-[var(--muted)]">
            <p>{profile.about[0]}</p>
            <p>{profile.about[1]}</p>
          </div>
          <p className="mt-8 font-mono text-[11px] tracking-[0.14em] text-[var(--faint)] uppercase">
            {profile.education.degree} · {profile.education.institution} ·{" "}
            {profile.education.period}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
