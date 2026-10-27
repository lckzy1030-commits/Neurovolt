import Link from "next/link";
import { ResourceGlyph } from "@/components/icons/ResourceGlyph";
import { RESOURCE_CARDS } from "@/lib/nav";

type Card = (typeof RESOURCE_CARDS)[number];

export function ResourceCard({ href, title, description, icon }: Card) {
  return (
    <Link
      href={href}
      className="group relative block min-h-[148px] overflow-hidden rounded-[1.35rem] border border-white/[0.07] bg-[#101018]/90 px-6 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-[#14141e]"
    >
      <div className="pointer-events-none absolute -bottom-4 -right-3 opacity-100">
        <ResourceGlyph name={icon} />
      </div>
      <h3 className="relative text-[1.35rem] font-medium tracking-tight text-zinc-100">{title}</h3>
      <p className="relative mt-2 max-w-[16rem] text-[13px] leading-relaxed text-zinc-500">
        {description}
      </p>
    </Link>
  );
}
