import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Страница не найдена",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <section style={{
        flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
        textAlign: "center", padding: "64px 24px 72px",
        background: "linear-gradient(180deg,#FFFFFF 0%,#F3F5F9 100%)",
      }}>
        <img
          src="/404-tractor.png"
          alt="Здесь ничего нет"
          style={{ width: "clamp(200px, 40vw, 320px)", height: "auto", marginBottom: 12 }}
        />

        <h1 style={{
          fontSize: "clamp(2.4rem, 8vw, 4rem)", fontWeight: 800, color: "#0D1B4C",
          margin: "0 0 8px", lineHeight: 1,
        }}>
          404
        </h1>

        <h2 style={{ fontSize: "clamp(1.2rem, 3vw, 1.6rem)", fontWeight: 800, color: "#0D1B4C", margin: "0 0 10px" }}>
          Тут пусто — ты свернул не туда
        </h2>

        <p style={{
          fontSize: "1rem", color: "#4A5568", maxWidth: 480, margin: "0 0 32px", lineHeight: 1.65, fontWeight: 500,
        }}>
          Такой страницы нет или её уже укатили на тракторе. Но всё полезное для переезда
          в Сербию — на месте.
        </p>

        <Link href="/" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 15, fontWeight: 700, textDecoration: "none",
          color: "#fff", background: "#2E5CAA",
          borderRadius: 10, padding: "12px 24px",
          boxShadow: "0 4px 14px rgba(46,92,170,0.35)",
        }}>
          На главную →
        </Link>
      </section>

      <Footer />
    </div>
  );
}
