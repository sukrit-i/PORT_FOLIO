import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolio, VISIBLE_STACK_LIMIT } from "../data/portfolio";

export function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-16 border-b border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
          01 / Projects
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
          Featured Engineering Work
        </h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {portfolio.caseStudies.map((study, index) => {
            const visibleStack = study.stack.slice(0, VISIBLE_STACK_LIMIT);
            const hiddenCount = study.stack.length - visibleStack.length;

            return (
              <motion.article
                key={study.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="flex h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
              >
                <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--faint)] uppercase">
                  {study.category}
                </p>
                <h3 className="mt-3 text-lg font-medium tracking-tight">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {study.cardSummary}
                </p>
                <ul className="mt-4 space-y-2">
                  {study.cardHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="border-l border-[var(--border-strong)] pl-3 text-sm leading-6 text-[var(--fg)]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {visibleStack.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[11px] text-[var(--muted)]"
                    >
                      {item}
                    </li>
                  ))}
                  {hiddenCount > 0 ? (
                    <li className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[11px] text-[var(--faint)]">
                      +{hiddenCount}
                    </li>
                  ) : null}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <Link
                    to={`/projects/${study.slug}`}
                    className="font-mono text-[11px] tracking-[0.12em] text-[var(--fg)] uppercase transition-colors hover:text-[var(--muted)]"
                  >
                    Read Case Study →
                  </Link>
                  <a
                    href={study.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
                  >
                    GitHub
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
