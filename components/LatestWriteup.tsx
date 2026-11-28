import SectionHeading from "./SectionHeadings";
import { entries } from "@/data/logEntries";

// The newest entry that has a write-up. Entries are ordered oldest -> newest
// in data/log.ts, so we search from the end. Add a new entry there and this
// section updates automatically.
const latest = [...entries].reverse().find((e) => e.details);

export default function LatestWriteup() {
  if (!latest || !latest.details) return null;
  const { details } = latest;
  const preview = details.images?.slice(0, 2) ?? [];

  return (
    <section id="latest" className="border-b border-border px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="01.1" label="latest write-up" />
        <article className="rounded-lg border border-border bg-panel p-6 transition-colors hover:border-amber/50">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-muted">{latest.id}</span>
            <span className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
              {latest.category}
            </span>
          </div>
          <h3 className="mb-2 font-mono text-lg text-ink">{latest.title}</h3>
          <p className="mb-4 text-sm text-ink/80">{latest.summary}</p>

          {latest.tools && (
            <p className="mb-4 font-mono text-xs text-muted">
              tools: <span className="text-ink/80">{latest.tools.join(" · ")}</span>
            </p>
          )}

          <p className="mb-1 font-mono text-xs uppercase tracking-wide text-teal">
            challenge
          </p>
          <p className="mb-4 text-sm text-ink/90">{details.challenge}</p>

          {preview.length > 0 && (
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              {preview.map((img) => (
                <figure key={img.src}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full rounded border border-border"
                  />
                  {img.caption && (
                    <figcaption className="mt-1 font-mono text-xs text-muted">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          <div className="mb-4 flex flex-wrap gap-2">
            {latest.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-teal"
              >
                #{t}
              </span>
            ))}
          </div>

          <a
            href="#log"
            className="font-mono text-xs text-amber transition-colors hover:text-teal"
          >
            read full write-up →
          </a>
        </article>
      </div>
    </section>
  );
}