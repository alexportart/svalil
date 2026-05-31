import { getArticle, getArticles } from "@/lib/articles";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Svalil.com — статья для эмигрантов в Сербии";

export function generateStaticParams() {
  return getArticles().map(a => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return renderOgImage({
    title: article?.title ?? "Статья",
    label: "Статья",
    badge: article ? `${article.readTime} мин` : undefined,
  });
}
