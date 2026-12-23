import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-b border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
          03 / Skills
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
          Technical Expertise
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {portfolio.skills.map((group, index) => (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-lg border border-[var(--border)] p-6"
            >
              <h3 className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[12px] text-[var(--fg)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
