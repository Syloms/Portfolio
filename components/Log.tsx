import SectionHeading from "./SectionHeadings";
import { entries, type Entry } from "@/data/logEntries";

function folderOf(e: Entry): string {
  if (e.folder) return e.folder;
  return e.category === "dev project" ? "projects" : e.tags[0];
}

// Folders with the newest activity come first; entries inside are newest first.
const folders = (() => {
  const map = new Map<string, { entry: Entry; order: number }[]>();
  entries.forEach((entry, order) => {
    const key = folderOf(entry);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push({ entry, order });
  });
  return [...map.entries()]
    .map(([name, items]) => ({
      name,
      items: [...items].sort((a, b) => b.order - a.order),
      newest: Math.max(...items.map((i) => i.order)),
    }))
    .sort((a, b) => b.newest - a.newest);
})();

const hideMarker = "list-none [&::-webkit-details-marker]:hidden";

function FolderIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H7.5a2 2 0 0 0-1.9 1.4L3 18V7Z" />
      <path d="M3 18l2.6-6.6A2 2 0 0 1 7.5 10H22l-2.4 7.2A2 2 0 0 1 17.7 19H5a2 2 0 0 1-2-1Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-teal">
      <span className="h-px w-4 bg-teal/60" />
      {children}
    </p>
  );
}

function CategoryBadge({ category }: { category: string }) {
  const isDev = category === "dev project";
  return (
    <span
      className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] sm:inline-flex ${
        isDev
          ? "border-amber/40 bg-amber/5 text-amber"
          : "border-teal/40 bg-teal/5 text-teal"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isDev ? "bg-amber" : "bg-teal"}`} />
      {category}
    </span>
  );
}

function EntryRow({ e, last }: { e: Entry; last: boolean }) {
  return (
    <details className="group/row relative pl-5">
      {/* tree connector */}
      <span className="absolute left-0 top-0 h-[22px] w-4 rounded-bl border-b border-l border-border" />
      {!last && <span className="absolute bottom-0 left-0 top-[22px] w-px bg-border" />}

      <summary
        className={`${hideMarker} flex cursor-pointer select-none items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-teal/5 group-open/row:bg-teal/5`}
      >
        <span className="font-mono text-[11px] text-muted transition-transform group-open/row:rotate-90">
          ▸
        </span>
        <span className="font-mono text-[11px] text-muted">{e.id}</span>
        <span className="min-w-0 flex-1 truncate font-mono text-sm text-ink transition-colors group-hover/row:text-teal group-open/row:text-teal">
          {e.title}
        </span>
        <CategoryBadge category={e.category} />
      </summary>

      <div className="reveal mb-3 ml-3 mt-1 space-y-5 rounded-md border border-border bg-bg/50 p-4 text-sm text-ink/90">
        <p className="text-ink/80">{e.summary}</p>

        {e.tools && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              tools
            </span>
            {e.tools.map((t) => (
              <span
                key={t}
                className="rounded border border-border bg-panel px-2 py-0.5 font-mono text-xs text-ink/80"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {e.details && (
          <>
            <div>
              <Label>challenge</Label>
              <p>{e.details.challenge}</p>
            </div>

            <div>
              <Label>approach</Label>
              <ol className="space-y-3">
                {e.details.approach.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-7 shrink-0 items-center justify-center rounded border border-teal/40 bg-teal/5 font-mono text-[11px] text-teal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {e.details.commands && (
              <div>
                <Label>commands</Label>
                <div className="overflow-hidden rounded-md border border-border bg-bg">
                  <div className="flex items-center gap-1.5 border-b border-border bg-panel px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-alert/70" />
                    <span className="h-2 w-2 rounded-full bg-amber/70" />
                    <span className="h-2 w-2 rounded-full bg-teal/70" />
                    <span className="ml-2 font-mono text-[11px] text-muted">shell</span>
                  </div>
                  <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-ink">
                    {e.details.commands}
                  </pre>
                </div>
              </div>
            )}

            {e.details.images && (
              <div>
                <Label>evidence</Label>
                <div className="grid gap-4 sm:grid-cols-2">
                  {e.details.images.map((img) => (
                    <figure key={img.src} className="group/img">
                      <a
                        href={img.src}
                        target="_blank"
                        rel="noreferrer"
                        className="block overflow-hidden rounded-md border border-border transition-colors group-hover/img:border-teal/60"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full transition-transform duration-300 group-hover/img:scale-[1.02]"
                        />
                      </a>
                      {img.caption && (
                        <figcaption className="mt-1.5 font-mono text-[11px] text-muted">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-md border-l-2 border-amber bg-amber/5 px-4 py-3">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-amber">
                takeaway
              </p>
              <p className="text-ink/90">{e.details.takeaway}</p>
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
          {e.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-teal"
            >
              #{t}
            </span>
          ))}
          {e.href && (
            <a
              href={e.href}
              target="_blank"
              rel="noreferrer"
              className="ml-auto font-mono text-xs text-amber transition-colors hover:text-teal"
            >
              view repo →
            </a>
          )}
        </div>
      </div>
    </details>
  );
}

export default function Log() {
  return (
    <section id="log" className="border-b border-border px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="01.2"
          label="log"
          meta={`${entries.length} entries · ${folders.length} folders`}
        />

        <div className="space-y-3">
          {folders.map((f, i) => (
            <details
              key={f.name}
              open={i === 0}
              className="group/folder overflow-hidden rounded-lg border border-border bg-panel transition-colors open:border-amber/40 hover:border-amber/40"
            >
              <summary
                className={`${hideMarker} flex cursor-pointer select-none items-center gap-3 px-4 py-3.5 transition-colors group-open/folder:bg-bg/30`}
              >
                <span className="text-amber">
                  <span className="group-open/folder:hidden">
                    <FolderIcon open={false} />
                  </span>
                  <span className="hidden group-open/folder:inline">
                    <FolderIcon open />
                  </span>
                </span>
                <span className="font-mono text-sm text-ink">
                  <span className="text-teal">~/</span>
                  {f.name}
                  <span className="text-muted">/</span>
                </span>
                <span className="rounded-full border border-border bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-muted">
                  {f.items.length}
                </span>
                <span className="ml-auto hidden font-mono text-[11px] text-muted sm:inline">
                  latest: {f.items[0].entry.id}
                </span>
                <span className="font-mono text-xs text-muted transition-transform group-open/folder:rotate-90">
                  ▸
                </span>
              </summary>

              <div className="reveal border-t border-border px-3 py-3">
                {f.items.map(({ entry }, idx) => (
                  <EntryRow
                    key={entry.id}
                    e={entry}
                    last={idx === f.items.length - 1}
                  />
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}