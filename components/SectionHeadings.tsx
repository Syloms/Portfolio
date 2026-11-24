export default function SectionHeading({
  index,
  label,
  meta,
}: {
  index: string;
  label: string;
  meta?: string;
}) {
  return (
    <div className="mb-6 flex items-baseline justify-between font-mono text-xs">
      <p className="text-teal">
        <span className="text-muted">{index} //</span> ./{label}
      </p>
      {meta && <p className="text-muted">{meta}</p>}
    </div>
  );
}