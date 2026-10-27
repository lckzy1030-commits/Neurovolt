export type BrowseGlyphName =
  | "db"
  | "tree"
  | "stack"
  | "brain"
  | "book"
  | "ester"
  | "syringe"
  | "plot"
  | "bolt"
  | "mix"
  | "atlas"
  | "family";

export function BrowseGlyph({ name }: { name: BrowseGlyphName }) {
  const cls = "h-4 w-4 shrink-0 text-zinc-500";
  if (name === "db") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <ellipse cx="8" cy="4" rx="5" ry="2.2" />
        <path d="M3 4v3.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V4M3 7.5V11c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V7.5" />
      </svg>
    );
  }
  if (name === "tree") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="8" cy="3" r="1.4" />
        <path d="M8 4.4v2.4M5.5 11 8 6.8 10.5 11M4 14l1.5-3M12 14l-1.5-3" />
        <circle cx="5.5" cy="11" r="1.1" />
        <circle cx="10.5" cy="11" r="1.1" />
      </svg>
    );
  }
  if (name === "stack") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M3 11.5 8 13.5 13 11.5M3 8.5 8 10.5 13 8.5M3 5.5 8 3.5 13 5.5 8 7.5z" />
      </svg>
    );
  }
  if (name === "brain" || name === "atlas") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M5 12.5c-2 0-3-1.7-3-3.5 0-1.4.7-2.4 1.6-3C4 4.2 5.4 3 8 3c2.2 0 3.6.9 4.3 2.2 1 .4 1.7 1.4 1.7 2.8 0 1.6-.8 2.8-2.1 3.3-.4 1.2-1.6 2.2-3.4 2.2-1.2 0-2-.4-2.5-1" />
        <path d="M8 3.2v9.6M6 7.5h2.8M6.2 10h2.4" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M3 3.5h4.2c1.2 0 1.8.6 1.8 1.6v7.4H3.8c-.4 0-.8-.4-.8-.8zM13 3.5H8.8C7.6 3.5 7 4.1 7 5.1v7.4h5.2c.4 0 .8-.4.8-.8z" />
      </svg>
    );
  }
  if (name === "ester") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M6 2v5L3.5 14h9L10 7V2M6 5h4" />
      </svg>
    );
  }
  if (name === "syringe") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="m3.5 12.5 1.5-1.5 6-6 1.5 1.5-6 6-1.5 1.5zM10 4.5l1.5 1.5M4.5 11.5 2.5 13.5" />
      </svg>
    );
  }
  if (name === "plot") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M2.5 13h11M3.5 12V3.5M4.5 10c2-3.5 3-1.8 5-4 1.4 1.4 2 .4 3.5-1.6" />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="currentColor">
        <path d="M9 1.5 4 8h3.2L6.2 14.5 12 7.2H8.6L9 1.5z" />
      </svg>
    );
  }
  if (name === "mix") {
    return (
      <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="5" cy="5.5" r="2.2" />
        <circle cx="11" cy="5.5" r="2.2" />
        <circle cx="8" cy="11" r="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="3" y="3" width="10" height="10" rx="2" />
      <path d="M6 8h4M8 6v4" />
    </svg>
  );
}
