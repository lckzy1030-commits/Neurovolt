export function PageHero({
  kicker,
  title,
  dek,
}: {
  kicker?: string;
  title: string;
  dek?: string;
}) {
  return (
    <header className="mb-10">
      {kicker ? (
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">{kicker}</p>
      ) : null}
      <h1 className="text-[2rem] font-medium tracking-tight text-zinc-50 md:text-[2.4rem]">{title}</h1>
      {dek ? <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-zinc-500">{dek}</p> : null}
    </header>
  );
}
