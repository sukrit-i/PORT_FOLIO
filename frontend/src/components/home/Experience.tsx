import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";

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
          Roles and internships
        </h2>

        <div className="mt-10 space-y-6">
          {portfolio.experience.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 1, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-medium tracking-tight">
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
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[var(--muted)]">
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
                            className="text-sm leading-6 text-[var(--fg)]"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
