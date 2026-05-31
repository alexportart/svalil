import Link from "next/link";
import { RelatedItem, RelatedKind } from "@/lib/related";

const KIND_META: Record<RelatedKind, { label: string; color: string }> = {
  guide:   { label: "Гайд",       color: "#7C3AED" },
  article: { label: "Статья",     color: "#0EA5E9" },
  topic:   { label: "Справочник", color: "#059669" },
  roadmap: { label: "Карта",      color: "#2E5CAA" },
};

export default function RelatedContent({
  items,
  title = "Смотрите также",
}: {
  items: RelatedItem[];
  title?: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <div style={{ marginTop: 48, paddingTop: 40, borderTop: "1px solid rgba(13,27,76,0.1)" }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0D1B4C", marginBottom: 16 }}>
        {title}
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((it) => {
          const k = KIND_META[it.kind];
          return (
            <Link key={it.href} href={it.href} style={{ textDecoration: "none" }}>
              <div style={{
                background: "#fff", border: "1.5px solid rgba(13,27,76,0.1)",
                borderRadius: 12, padding: "14px 18px",
                display: "flex", alignItems: "center", gap: 12,
                transition: "border-color 0.15s",
              }}>
                <span style={{
                  flexShrink: 0,
                  fontSize: 10.5, fontWeight: 700, letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: k.color, background: `${k.color}14`,
                  border: `1px solid ${k.color}33`,
                  borderRadius: 99, padding: "3px 9px",
                }}>
                  {k.label}
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0D1B4C", lineHeight: 1.35 }}>
                    {it.title}
                  </span>
                  {it.description && (
                    <span style={{
                      display: "block", fontSize: 12, color: "#6B7280", marginTop: 2, lineHeight: 1.4,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>
                      {it.description}
                    </span>
                  )}
                </span>
                {it.meta && (
                  <span style={{ flexShrink: 0, fontSize: 11.5, color: "#94A3B8" }}>{it.meta}</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
