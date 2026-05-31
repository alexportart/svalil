import { getGuide, getGuides } from "@/lib/guides";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

const DIFF: Record<string, string> = { easy: "Легко", medium: "Средне", hard: "Сложно" };

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Svalil.com — гайд для эмигрантов в Сербии";

export function generateStaticParams() {
  return getGuides().map(g => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  return renderOgImage({
    title: guide?.title ?? "Гайд",
    label: "Гайд",
    badge: guide ? `${guide.steps.length} шагов · ${DIFF[guide.difficulty] ?? ""}`.trim() : undefined,
  });
}
