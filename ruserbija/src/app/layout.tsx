import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import PorosenokPeek from "@/components/PorosenokPeek";

const BASE_URL = "https://svalil.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Svalil.com — портал для эмигрантов в Сербии",
    template: "%s | Svalil.com",
  },
  description:
    "Всё для эмигранта в Сербии: AI-анализ Facebook-групп, статьи, пошаговые гайды. Жильё, банки, ВНЖ, USDT, стоимость жизни — мгновенные ответы.",
  keywords: [
    "Сербия", "эмигранты", "ВНЖ", "жильё", "банк", "USDT", "ПМЖ",
    "русские в Сербии", "переезд в Сербию", "Svalil", "портал эмигрантов",
  ],
  authors: [{ name: "Svalil.com", url: BASE_URL }],
  robots: "index, follow",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Svalil.com — портал для эмигрантов в Сербии",
    description:
      "Всё для эмигранта в Сербии: жильё, банки, ВНЖ, обмен USDT, расходы. AI-анализ реальных обсуждений + статьи и гайды.",
    type: "website",
    locale: "ru_RS",
    siteName: "Svalil.com",
    url: BASE_URL,
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Svalil.com — портал для эмигрантов в Сербии",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Svalil.com — портал для эмигрантов в Сербии",
    description:
      "Всё для эмигранта в Сербии: жильё, банки, ВНЖ, обмен USDT, расходы. AI-анализ реальных обсуждений + статьи и гайды.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full">
        {/* Yandex.Metrika counter */}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=109533941', 'ym');

            ym(109533941, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>
        <noscript>
          <div>
            <img src="https://mc.yandex.ru/watch/109533941" style={{ position: "absolute", left: "-9999px" }} alt="" />
          </div>
        </noscript>
        {/* /Yandex.Metrika counter */}

        <Header />
        {children}
        <PorosenokPeek />
        {/* JSON-LD Schema.org для организации */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Svalil.com",
              url: BASE_URL,
              description:
                "Портал для эмигрантов в Сербии: справочник, статьи, гайды, AI-анализ Facebook-групп.",
              inLanguage: "ru",
              image: `${BASE_URL}/logo.png`,
            }),
          }}
        />
      </body>
    </html>
  );
}
