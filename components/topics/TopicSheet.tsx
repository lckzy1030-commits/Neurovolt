import Link from "next/link";
import type { LearnArticle } from "@/data/concepts";
import { LEARN_TOPIC_LABEL } from "@/data/concepts/types";
import { DOSE_ORIGIN_LABEL } from "@/lib/types";

export function TopicSheet({ article }: { article: LearnArticle }) {
  return (
    <article>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
        <Link href="/topics" className="hover:text-zinc-400">
          topics
        </Link>
        <span className="mx-2">/</span>
        {LEARN_TOPIC_LABEL[article.topic]}
      </p>
      <h1 className="mt-3 text-[2.2rem] font-medium tracking-tight">{article.title}</h1>
      <p className="mt-3 max-w-2xl text-[15px] text-zinc-400">{article.dek}</p>
      <div className="mt-10 max-w-2xl space-y-8">
        {article.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-[1.1rem] text-zinc-100">{s.heading}</h2>
            <p className="mt-2 whitespace-pre-wrap text-[14px] leading-relaxed text-zinc-400">{s.body}</p>
          </section>
        ))}
      </div>
      {article.doses?.length ? (
        <section className="mt-10">
          <h2 className="text-[1.1rem] text-zinc-100">Logged ranges</h2>
          <table className="mt-3 w-full text-left text-[13px]">
            <tbody>
              {article.doses.map((d) => (
                <tr key={d.slug + d.dose} className="border-t border-white/5">
                  <td className="py-2 pr-3">
                    <Link href={`/database/${d.slug}`} className="text-cyan-300">
                      {d.compound}
                    </Link>
                  </td>
                  <td className="py-2 pr-3 text-zinc-400">{DOSE_ORIGIN_LABEL[d.origin]}</td>
                  <td className="py-2 pr-3 text-zinc-100">{d.dose}</td>
                  <td className="py-2 text-zinc-500">{d.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </article>
  );
}
