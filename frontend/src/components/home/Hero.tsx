import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../../data/portfolio";

export function Hero() {
  const { profile } = portfolio;

  return (
    <section className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase"
        >
          Portfolio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--fg)] sm:text-5xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-4 max-w-2xl text-lg text-[var(--muted)]"
        >
          {profile.headline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-8 max-w-2xl text-[15px] leading-7 text-[var(--muted)]"
        >
          {profile.summary}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
          >
            GitHub
            <ArrowUpRight size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--hover)]"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
        <p className="mt-10 font-mono text-[11px] tracking-[0.14em] text-[var(--faint)] uppercase">
          {profile.education.degree} · {profile.education.institution} ·{" "}
          {profile.education.period}
        </p>
      </div>
    </section>
  );
}
