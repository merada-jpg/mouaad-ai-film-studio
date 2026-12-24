import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";

const locales = ["ar", "en"] as const;

type Locale = (typeof locales)[number];

export const metadata: Metadata = {
  title: "MOUAAD AI FILM STUDIO",
  description: "A cinematic production workspace powered by responsible AI.",
  applicationName: "MOUAAD AI FILM STUDIO",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) notFound();

  const isArabic = locale === "ar";

  return (
    <html lang={locale} dir={isArabic ? "rtl" : "ltr"} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
