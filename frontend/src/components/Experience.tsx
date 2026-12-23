import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";

const kindLabel: Record<string, string> = {
  production: "Production contribution",
  enterprise: "Enterprise project assistance",
  labs: "Labs & research",
  internship: "Internship",
};

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
          02 / Experience
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
          Professional Experience
        </h2>

        <ol className="relative mt-10 space-y-8 border-l border-[var(--border)] pl-6 sm:pl-8">
          {portfolio.experience.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="relative"
            >
              <span className="absolute top-2 -left-[31px] h-2.5 w-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] sm:-left-[39px]" />
              <article className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--faint)] uppercase">
                      {kindLabel[item.kind]}
                    </p>
                    <h3 className="mt-2 text-lg font-medium tracking-tight">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">{item.role}</p>
                  </div>
                  {item.period ? (
                    <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--faint)] uppercase">
                      {item.period}
                    </p>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                  {item.summary}
                </p>

                {item.points ? (
                  <ul className="mt-5 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="border-l border-[var(--border-strong)] pl-4 text-sm leading-6 text-[var(--fg)]"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.tracks ? (
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {item.tracks.map((track) => (
                      <div
                        key={track.title}
                        className="rounded-md border border-[var(--border)] p-4"
                      >
                        <h4 className="font-mono text-[11px] tracking-[0.14em] text-[var(--faint)] uppercase">
                          {track.title}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {track.points.map((point) => (
                            <li
                              key={point}
                              className="text-sm leading-6 text-[var(--muted)]"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
