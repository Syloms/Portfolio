import SectionHeading from "./SectionHeadings";

export default function LatestWriteup() {
  return (
    <section className="border-b border-border px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="01.1" label="latest-writeup" />
        <div className="grid gap-6 rounded-lg border border-border bg-panel p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <span className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
              CTF write-up
            </span>
            <h3 className="mt-4 font-mono text-xl text-ink">
              [Your latest solved challenge]
            </h3>
            <p className="mt-2 text-sm text-ink/80">
              One or two sentences: what the challenge asked and what you learned.
            </p>
            <a
              href="#log"
              className="mt-5 inline-block font-mono text-xs text-amber hover:underline"
            >
              read the entry →
            </a>
          </div>
          <pre className="scan overflow-x-auto rounded border border-border bg-bg p-4 font-mono text-xs leading-relaxed text-muted">
{`$ file challenge.bin
$ strings challenge.bin | grep -i "pico"
$ echo "<encoded>" | base64 -d

# inspect first, assume nothing`}
          </pre>
        </div>
      </div>
    </section>
  );
}