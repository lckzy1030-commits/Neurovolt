import Link from "next/link";

export function RecentCard({
  slug,
  name,
  blurb,
  tag,
}: {
  slug: string;
  name: string;
  blurb: string;
  tag: string;
}) {
  return (
    <Link
      href={`/database/${slug}`}
      className="flex min-w-[240px] flex-1 flex-col rounded-[1.35rem] border border-white/[0.07] bg-[#101018]/90 p-4 transition hover:border-white/15 hover:bg-[#14141e]"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
        <svg viewBox="0 0 48 48" className="h-10 w-10 text-cyan-200/40" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="16" cy="20" r="4" />
          <circle cx="28" cy="14" r="3.5" />
          <circle cx="32" cy="28" r="4" />
          <path d="M19.5 22.5 25 16.5M30.5 17.5 31.5 24" />
        </svg>
      </div>
      <h3 className="mt-4 text-[15px] font-medium text-zinc-100">{name}</h3>
      <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-zinc-500">{blurb}</p>
      <span className="mt-4 inline-flex w-fit rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-zinc-400">
        {tag}
      </span>
    </Link>
  );
}
