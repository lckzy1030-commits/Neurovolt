import { notFound } from "next/navigation";
import { LEARN_ARTICLES, getLearnArticle } from "@/data/concepts";
import { ArchivePage } from "@/components/layout/ArchivePage";
import { TopicSheet } from "@/components/topics/TopicSheet";

export function generateStaticParams() {
  return LEARN_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) notFound();
  return (
    <ArchivePage>
      <TopicSheet article={article} />
    </ArchivePage>
  );
}
