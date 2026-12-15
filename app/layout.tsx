import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://you-go.cc"),
  title: {
    default: "You-Go Web制作（ユーゴー）｜千葉県松戸市の地域のお店向けホームページ制作",
    template: "%s｜You-Go Web制作（ユーゴー）",
  },
  description:
    "千葉県松戸市で寝具店を経営する店主が作る、地域のお店・個人事業主さま向けの集客と予約につながるホームページ制作。わかりやすい料金プランで丁寧にサポートします。",
  openGraph: {
    title: "You-Go Web制作（ユーゴー）｜地域のお店向けホームページ制作",
    description:
      "千葉県松戸市で寝具店を経営する店主が作る、地域のお店・個人事業主さま向けの集客と予約につながるホームページ制作。",
    url: "https://you-go.cc",
    siteName: "You-Go Web制作（ユーゴー）",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "You-Go Web制作（ユーゴー）｜地域のお店向けホームページ制作",
    description:
      "千葉県松戸市で寝具店を経営する店主が作る、地域のお店・個人事業主さま向けの集客と予約につながるホームページ制作。",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        {/* 各ページの中身がここに表示されます */}
        <div className="flex-1">{children}</div>

        {/* 全ページ共通のフッター */}
        <footer className="border-t bg-white py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} You-Go Web制作（ユーゴー）
        </footer>
      </body>
    </html>
  );
}
