type Glyph = "db" | "tree" | "ester" | "bolt" | "syringe" | "plot" | "mix" | "atlas";

export function ResourceGlyph({ name }: { name: Glyph }) {
  const cls = "h-28 w-28 text-white/[0.06]";
  if (name === "db") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
        <ellipse cx="32" cy="16" rx="18" ry="8" />
        <path d="M14 16v12c0 4.4 8 8 18 8s18-3.6 18-8V16" />
        <path d="M14 28v12c0 4.4 8 8 18 8s18-3.6 18-8V28" />
      </svg>
    );
  }
  if (name === "tree") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="32" cy="12" r="5" />
        <path d="M32 17v10M22 42l10-15 10 15M16 54l6-12M48 54l-6-12" />
        <circle cx="22" cy="42" r="4" />
        <circle cx="42" cy="42" r="4" />
        <circle cx="16" cy="54" r="3.5" />
        <circle cx="48" cy="54" r="3.5" />
      </svg>
    );
  }
  if (name === "ester") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M24 8v20l-10 28h36L40 28V8" />
        <path d="M24 20h16" />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="currentColor">
        <path d="M36 6 16 36h14L28 58l22-34H36L40 6z" opacity="0.9" />
      </svg>
    );
  }
  if (name === "syringe") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="m14 50 6-6 24-24 6 6-24 24-6 6z" />
        <path d="m38 14 12 12M18 46l-8 8M28 24l12 12" />
      </svg>
    );
  }
  if (name === "plot") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M10 50h44M14 46V14" />
        <path d="M18 40c8-16 12-8 20-18 6 6 8 2 16-8" />
      </svg>
    );
  }
  if (name === "atlas") {
    return (
      <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M20 48c-8 0-12-7-12-14 0-6 3-10 7-12C16 14 22 10 32 10c9 0 15 4 18 9 4 2 7 6 7 12 0 6-3 11-8 13-2 5-7 9-14 9-5 0-8-2-10-4" />
        <path d="M32 12v40M24 28h14M25 38h12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={cls} fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="24" r="8" />
      <circle cx="44" cy="24" r="8" />
      <circle cx="32" cy="44" r="8" />
      <path d="m26 29 6 8M38 29l-6 8" />
    </svg>
  );
}
