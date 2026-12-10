import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import ThemeProvider from "@/components/layout/ThemeProvider";
import { getLocale, getDict } from "@/lib/i18n/server";
import { dirOf } from "@/lib/i18n/config";
import { I18nProvider } from "@/lib/i18n/client";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  const locale = getLocale();
  const t = getDict(locale);
  return {
    title: {
      default: t.meta.title,
      template: locale === "ar" ? "%s | هورايزن جروب" : "%s | Horizon Group",
    },
    description: t.meta.description,
    keywords: [
      "study in Turkey",
      "certified translation Ankara",
      "university admissions Turkey",
      "document legalization Ankara",
      "الدراسة في تركيا",
      "ترجمة محلفة أنقرة",
      "القبول الجامعي تركيا",
    ],
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://horizon-study.vercel.app"),
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AR" : "en_US",
      siteName: "Horizon Group",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#1560B8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocale();
  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${display.variable} ${body.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <I18nProvider locale={locale} dict={getDict(locale)}>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
