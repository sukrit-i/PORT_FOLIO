import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";

export function CaseStudies() {
  return (
    <section id="work" className="scroll-mt-16 border-b border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
              01 / Work
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Featured case studies
            </h2>
          </div>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {portfolio.caseStudies.map((study, index) => (
            <motion.article
              key={study.slug}
              initial={{ opacity: 1, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="grid gap-6 py-8 md:grid-cols-[88px_1fr_auto] md:items-start"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-[var(--faint)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-medium tracking-tight">
                    <Link
                      to={`/work/${study.slug}`}
                      className="transition-colors hover:text-[var(--muted)]"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  {study.contribution ? (
                    <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase">
                      {study.contribution}
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
                  {study.overview}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {study.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[11px] text-[var(--muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center gap-4 md:flex-col md:items-end">
                <Link
                  to={`/work/${study.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-[var(--fg)] uppercase transition-colors hover:text-[var(--muted)]"
                >
                  Details
                  <ArrowUpRight size={13} />
                </Link>
                <a
                  href={study.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
                >
                  Repo
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
