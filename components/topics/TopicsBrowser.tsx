import Link from "next/link";
import { LEARN_ARTICLES } from "@/data/concepts";
import { LEARN_TOPIC_LABEL } from "@/data/concepts/types";

export function TopicsBrowser() {
  return (
    <div>
      <h1 className="text-[2rem] font-medium tracking-tight">topics</h1>
      <p className="mt-2 text-[14px] text-zinc-500">the notes, written up — mechanisms, classes, and how people actually log doses.</p>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {LEARN_ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/topics/${a.slug}`}
              className="block rounded-2xl border border-white/10 bg-[#101018] p-5 hover:border-white/20"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                {LEARN_TOPIC_LABEL[a.topic]} · {a.minutes} min
              </p>
              <h2 className="mt-2 text-[17px] text-zinc-50">{a.title}</h2>
              <p className="mt-2 line-clamp-3 text-[13px] text-zinc-500">{a.dek}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
