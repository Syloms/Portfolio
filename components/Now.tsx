import SectionHeading from "./SectionHeadings";

const items = [
  "Working through picoCTF General Skills and Cryptography.",
  "Learning Wireshark and Nmap on practice labs.",
  "Reading up on OWASP MASVS for mobile app security.",
  "Writing up each solved challenge in the log.",
];

export default function Now() {
  return (
    <section id="now" className="border-b border-border px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="02" label="now" meta="updated Nov 2026" />
        <ol className="space-y-3 font-mono text-sm">
          {items.map((t, i) => (
            <li key={t} className="flex gap-4 rounded-lg border border-border bg-panel px-5 py-3">
              <span className="text-amber">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-ink/90">{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}