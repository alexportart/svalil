// CTA-блок «Подписаться» в конце статей и гайдов.
// Тон: польза + лёгкая ирония в духе сайта. Серверный компонент, hover через CSS.

const TG_URL = "https://t.me/svalil_com";
const FB_URL = "https://www.facebook.com/groups/svalil/";

export default function SubscribeCTA() {
  return (
    <div style={{
      marginTop: 16,
      background: "#F8F9FC",
      border: "1.5px solid rgba(46,92,170,0.18)",
      borderRadius: 14,
      padding: "14px 16px",
    }}>
      <style>{`
        .sub-btn { display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;text-decoration:none;border-radius:9px;padding:8px 13px;transition:transform 0.15s, opacity 0.15s, box-shadow 0.15s;border:none;cursor:pointer; }
        .sub-btn:hover { transform:translateY(-1px); opacity:0.92; box-shadow:0 4px 14px rgba(13,27,76,0.12); }
        .sub-tg { background:#0088cc; color:#fff; }
        .sub-fb { background:#fff; color:#1877f2; border:1.5px solid rgba(24,119,242,0.3); }
      `}</style>

      <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0D1B4C", margin: "0 0 4px", lineHeight: 1.3 }}>
        Не узнавай новости последним 🐷
      </h3>

      <p style={{ fontSize: 12.5, color: "#6B7280", margin: "0 0 12px", lineHeight: 1.5, maxWidth: 520 }}>
        Свежие гайды, курсы валют и лайфхаки — в канале и группе раньше, чем на сайте.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="sub-btn sub-tg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
          Подписаться в Telegram
        </a>
        <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="sub-btn sub-fb">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          Вступить в группу FB
        </a>
      </div>
    </div>
  );
}
