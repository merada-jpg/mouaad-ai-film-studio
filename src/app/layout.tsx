import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MOUAAD AI FILM STUDIO",
  description: "A cinematic production workspace powered by responsible AI.",
  applicationName: "MOUAAD AI FILM STUDIO",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
