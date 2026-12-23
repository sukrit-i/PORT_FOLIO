import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { getCaseStudy } from "../data/portfolio";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetail() {
  const { slug } = useParams();
  const study = slug ? getCaseStudy(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [slug]);

  if (!study) {
    return <NotFoundPage />;
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
      >
        <ArrowLeft size={14} />
        Back to home
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8"
      >
        <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
          {study.category}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {study.title}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--muted)]">
          {study.tagline}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {study.stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[12px] text-[var(--muted)]"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <a
            href={study.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
          >
            GitHub repository
            <ArrowUpRight size={15} />
          </a>
        </div>
      </motion.header>

      <section className="mt-14 border-t border-[var(--border)] pt-10">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
          Problem statement & scope
        </h2>
        <div className="mt-5 max-w-3xl space-y-4">
          {study.problem.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[15px] leading-7 text-[var(--muted)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {study.scopeCallout ? (
          <aside className="mt-8 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
              {study.scopeCallout.title}
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              {study.scopeCallout.team}
            </p>
            <p className="mt-5 font-mono text-[11px] tracking-[0.14em] text-[var(--fg)] uppercase">
              My scope
            </p>
            <ul className="mt-3 space-y-2">
              {study.scopeCallout.mine.map((item) => (
                <li
                  key={item}
                  className="border-l border-[var(--border-strong)] pl-3 text-sm leading-6 text-[var(--fg)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </section>

      <section className="mt-14 border-t border-[var(--border)] pt-10">
        <h2 className="mb-5 font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
          Architecture
        </h2>
        <ArchitectureDiagram diagramId={study.diagramId} />
      </section>

      <section className="mt-14 border-t border-[var(--border)] pt-10">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
          Key engineering decisions
        </h2>
        <ol className="mt-6 space-y-4">
          {study.decisions.map((decision, index) => (
            <li
              key={decision.title}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--faint)] uppercase">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-base font-medium tracking-tight">
                {decision.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {decision.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 border-t border-[var(--border)] pt-10">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-[var(--faint)] uppercase">
          {study.reference.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)]">
          {study.reference.caption}
        </p>
        <div className="mt-6 space-y-3 md:hidden">
          {study.reference.rows.map((row) => (
            <article
              key={row.join("|")}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
            >
              {row.map((cell, cellIndex) => (
                <div
                  key={`${row[0]}-${cellIndex}`}
                  className={cellIndex === 0 ? "" : "mt-3"}
                >
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--faint)] uppercase">
                    {study.reference.columns[cellIndex]}
                  </p>
                  <p
                    className={`mt-1 text-sm leading-6 ${
                      cellIndex === 0
                        ? "font-mono text-[12px] text-[var(--fg)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {cell}
                  </p>
                </div>
              ))}
            </article>
          ))}
        </div>

        <div className="mt-6 hidden overflow-x-auto rounded-lg border border-[var(--border)] md:block">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-[var(--bg-elevated)]">
              <tr>
                {study.reference.columns.map((column) => (
                  <th
                    key={column}
                    className="border-b border-[var(--border)] px-4 py-3 font-mono text-[11px] tracking-[0.12em] text-[var(--faint)] uppercase"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {study.reference.rows.map((row) => (
                <tr key={row.join("|")} className="align-top">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={`border-b border-[var(--border)] px-4 py-3 leading-6 ${
                        cellIndex === 0
                          ? "font-mono text-[12px] text-[var(--fg)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
