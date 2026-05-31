import { TopicId } from "./types";
import { getArticles } from "./articles";
import { getGuides } from "./guides";
import { getCategory } from "./handbook";

export type RelatedKind = "article" | "guide" | "topic" | "roadmap";

export interface RelatedItem {
  kind: RelatedKind;
  href: string;
  title: string;
  description?: string;
  meta?: string;
}

// TopicId (категория статей/гайдов) -> slug категории справочника (best-effort).
const TOPIC_TO_HANDBOOK: Record<TopicId, string> = {
  housing: "lichnoe", cost_of_living: "lichnoe", transport: "lichnoe", sim: "lichnoe",
  food: "lichnoe", language: "lichnoe", education: "lichnoe", notary: "lichnoe",
  banks: "banki", vnj: "vnj", healthcare: "medicina", auto: "avto",
  business: "biznes", taxes: "biznes", coworking: "biznes", remote_work: "biznes",
  moving: "predislovie", pets: "predislovie",
};

// Обратный маппинг: slug справочника -> список TopicId
function topicsForHandbook(handbookSlug: string): TopicId[] {
  return (Object.keys(TOPIC_TO_HANDBOOK) as TopicId[]).filter(
    (t) => TOPIC_TO_HANDBOOK[t] === handbookSlug
  );
}

const ROADMAP_ITEM: RelatedItem = {
  kind: "roadmap",
  href: "/roadmap",
  title: "Карта пути эмигранта",
  description: "Все варианты легализации в Сербии на одной схеме",
};

/**
 * Собирает смешанные релевантные ссылки для страницы материала.
 * - currentType/currentSlug — чтобы не ссылаться на саму себя;
 * - categories — категории текущего материала (TopicId) для подбора.
 */
export function getRelatedContent(opts: {
  currentType: "article" | "guide" | "topic";
  currentSlug: string;
  categories: TopicId[];
  limit?: number;
}): RelatedItem[] {
  const { currentType, currentSlug, categories, limit = 5 } = opts;
  const cats = new Set(categories);
  const items: RelatedItem[] = [];
  const seen = new Set<string>();

  const push = (it: RelatedItem) => {
    if (seen.has(it.href)) return;
    seen.add(it.href);
    items.push(it);
  };

  const matchGuides = getGuides().filter((g) => cats.has(g.category as TopicId));
  const matchArticles = getArticles().filter((a) => cats.has(a.category as TopicId));

  const guideItems = matchGuides
    .filter((g) => !(currentType === "guide" && g.slug === currentSlug))
    .map<RelatedItem>((g) => ({
      kind: "guide", href: `/guides/${g.slug}`, title: g.title,
      description: g.description, meta: `${g.steps.length} шагов`,
    }));

  const articleItems = matchArticles
    .filter((a) => !(currentType === "article" && a.slug === currentSlug))
    .map<RelatedItem>((a) => ({
      kind: "article", href: `/articles/${a.slug}`, title: a.title,
      description: a.description, meta: `${a.readTime} мин`,
    }));

  // Приоритет: сначала «другой» тип, затем свой
  if (currentType === "article") {
    guideItems.forEach(push);
    articleItems.forEach(push);
  } else if (currentType === "guide") {
    articleItems.forEach(push);
    guideItems.forEach(push);
  } else {
    // на странице темы: и гайды, и статьи равнозначно
    guideItems.forEach(push);
    articleItems.forEach(push);
  }

  // Ссылка на тему справочника (для статей/гайдов)
  if (currentType !== "topic") {
    const handbookSlug = TOPIC_TO_HANDBOOK[categories[0]];
    const cat = handbookSlug ? getCategory(handbookSlug) : null;
    if (cat) {
      push({
        kind: "topic", href: `/topics/${cat.slug}`,
        title: cat.title, description: cat.description,
      });
    }
  }

  // Общий якорь — карта пути
  push(ROADMAP_ITEM);

  return items.slice(0, limit);
}

/** Для страницы темы справочника: по её слагу собрать связанные статьи/гайды. */
export function getRelatedForTopic(handbookSlug: string, limit = 6): RelatedItem[] {
  const topics = topicsForHandbook(handbookSlug);
  return getRelatedContent({
    currentType: "topic",
    currentSlug: handbookSlug,
    categories: topics,
    limit,
  }).filter((it) => it.kind !== "topic");
}
