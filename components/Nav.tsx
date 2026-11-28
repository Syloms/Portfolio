const links = [
  { href: "#about", label: "about" },
  { href: "#now", label: "now" },
  { href: "#skills", label: "skills" },
  { href: "#credentials", label: "credentials" },
  { href: "#log", label: "log" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
  <a href="#top" className="shrink-0 font-mono text-sm text-ink">
    <span className="text-teal">$</span>
    <span className="hidden sm:inline"> whoami</span>
  </a>
  <ul className="flex gap-4 overflow-x-auto whitespace-nowrap font-mono text-xs text-muted sm:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    {links.map((l) => (
      <li key={l.href}>
        <a href={l.href} className="block py-1 transition-colors hover:text-amber">
          ./{l.label}
        </a>
      </li>
    ))}
  </ul>
</nav>
    </header>
  );
}
