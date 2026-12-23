import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { getCaseStudy } from "../data/portfolio";
import { NotFoundPage } from "./NotFoundPage";

export function CaseStudyPage() {
  const { slug } = useParams();
  const study = slug ? getCaseStudy(slug) : undefined;

  if (!study) {
    return <NotFoundPage />;
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
      >
        <ArrowLeft size={14} />
        Back to projects
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8"
      >
        <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
          Case study
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {study.title}
        </h1>
        {study.contribution ? (
          <p className="mt-4 inline-flex rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)] uppercase">
            {study.contribution}
          </p>
        ) : null}
        <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[var(--muted)]">
          {study.overview}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={study.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
          >
            View repository
            <ArrowUpRight size={15} />
          </a>
        </div>

        <section className="mt-12 border-t border-[var(--border)] pt-8">
          <h2 className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
            Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.stack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[12px] text-[var(--muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-[var(--border)] pt-8">
          <h2 className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
            Key highlights
          </h2>
          <ul className="mt-5 space-y-3">
            {study.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 font-mono text-[13px] leading-6 text-[var(--fg)]"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
