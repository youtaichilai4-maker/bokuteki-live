import type { Metadata } from "next";
import { masthead, headline, body, japanese, filler } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE BOKKATEKI TIMES — 牧歌的な家 LAST LIVE",
  description:
    "牧歌的な家 ラストライブ 2026/3/27 @ホンキートンク京都 — All the News That's Fit to Sing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${masthead.variable} ${headline.variable} ${body.variable} ${japanese.variable} ${filler.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
