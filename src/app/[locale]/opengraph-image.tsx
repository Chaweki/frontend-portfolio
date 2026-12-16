import { ImageResponse } from "next/og";
import { routing, type Locale } from "@/i18n/routing";

export const alt = "Ahmed Chaouki Maamri, Frontend Engineer & Creative Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const copy: Record<Locale, { role: string; line: string }> = {
  en: {
    role: "Frontend Engineer & Creative Developer",
    line: "Storefronts, back offices, ERPs, landing pages and mobile apps.",
  },
  fr: {
    role: "Ingénieur frontend et développeur créatif",
    line: "Boutiques en ligne, back-offices, ERP, landing pages et applications mobiles.",
  },
};

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const text = copy[(routing.locales as readonly string[]).includes(locale) ? (locale as Locale) : "en"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0c0c0e",
          color: "#f4f4f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#c9c9ce" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#e7b46a" }} />
          {text.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 0.95, letterSpacing: -4 }}>
            <span>Ahmed Chaouki</span>
            <span>Maamri</span>
          </div>
          <div style={{ fontSize: 30, color: "#a1a1a8" }}>{text.line}</div>
        </div>
      </div>
    ),
    size,
  );
}
