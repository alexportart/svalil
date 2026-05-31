import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Универсальный генератор OG-картинки в фирменном стиле svalil.com.
export function renderOgImage({
  title,
  label,
  badge,
}: {
  title: string;
  label: string;   // "Статья" / "Гайд" / раздел
  badge?: string;  // напр. сложность, время чтения
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0D1B4C 0%, #2E5CAA 100%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Верх: метка раздела */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#9DB8E8",
              background: "rgba(255,255,255,0.1)",
              border: "2px solid rgba(255,255,255,0.25)",
              borderRadius: 999,
              padding: "8px 24px",
            }}
          >
            {label}
          </div>
          {badge ? (
            <div
              style={{
                fontSize: 24,
                fontWeight: 600,
                color: "#fff",
                background: "rgba(229,57,53,0.85)",
                borderRadius: 999,
                padding: "8px 22px",
              }}
            >
              {badge}
            </div>
          ) : null}
        </div>

        {/* Заголовок */}
        <div
          style={{
            display: "flex",
            fontSize: title.length > 70 ? 56 : 68,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.15,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>

        {/* Низ: бренд */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: "#fff" }}>Svalil</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: "#E53935" }}>.com</div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)", marginLeft: 8 }}>
            · портал для эмигрантов в Сербии 🇷🇸
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
