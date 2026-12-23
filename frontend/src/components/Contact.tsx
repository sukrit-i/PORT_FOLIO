import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { portfolio } from "../data/portfolio";

export function Contact() {
  const { profile } = portfolio;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
            05 / Contact
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)]">
            Reach out by email, or continue the conversation on GitHub and
            LinkedIn.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
              aria-live="polite"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied" : "Copy Email"}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {profile.email}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
