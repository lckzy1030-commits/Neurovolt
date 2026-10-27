"use client";

import { T } from "@/components/i18n/LocaleRoot";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/[0.06] px-5 py-10 text-[12px] leading-relaxed text-zinc-600">
      <div className="mx-auto max-w-[1280px] space-y-4">
        <p>
          <T k="footer.1" />
        </p>
        <p>
          <T k="footer.2" />
        </p>
        <p className="pt-2 text-zinc-700">© 2026 NeuroVault. Private pharmapedia.</p>
      </div>
    </footer>
  );
}
