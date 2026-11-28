import SectionHeading from "./SectionHeadings";

const links = [
  { label: "email", value: "ethanjamesestino@gmail.com", href: "mailto: ethanjamesestino@gmail.com" },
  { label: "github", value: "github.com/Sylom", href: "https://github.com/Sylom" },
  { label: "linkedin", value: "linkedin.com/in/ethan-james-estino", href: "https://www.linkedin.com/in/ethan-james-estino-5ab6a944b" },
  { label: "tryhackme", value: "tryhackme.com/p/saberu1213", href: "https://tryhackme.com/p/saberu1213" },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="04" label="contact" />
        <div className="rounded-lg border border-border bg-panel p-6 sm:p-8">
          <p className="mb-6 max-w-md text-ink/90">
            Open to internships, entry-level roles, and conversations with
            anyone further along this path than I am. Reach out any of these
            ways.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:justify-between rounded border border-border px-4 py-3 font-mono text-sm text-ink transition-colors hover:border-amber hover:text-amber"
              >
                <span className="text-muted">{l.label}</span>
                <span className="break-all">{l.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
