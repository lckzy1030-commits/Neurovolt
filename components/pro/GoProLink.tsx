import type { ReactNode } from "react";
import Link from "next/link";

type Variant = "solid" | "banner" | "nudge" | "ghost";

export function GoProLink({
  children,
  variant = "solid",
  className = "",
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const styles: Record<Variant, string> = {
    solid:
      "inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-3.5 text-[15px] font-semibold tracking-tight text-zinc-950 shadow-[0_0_28px_rgba(245,158,11,0.28)] hover:from-amber-200 hover:to-amber-400",
    banner:
      "inline-flex shrink-0 items-center justify-center rounded-full bg-amber-400 px-4 py-2 text-[12px] font-semibold text-zinc-950 hover:bg-amber-300",
    nudge: "text-[12px] text-amber-400/85 hover:text-amber-300",
    ghost:
      "inline-flex items-center justify-center rounded-full border border-amber-400/40 px-4 py-2 text-[12px] font-semibold text-amber-200 hover:border-amber-300 hover:text-amber-100",
  };

  return (
    <Link href="/pricing" className={`${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
