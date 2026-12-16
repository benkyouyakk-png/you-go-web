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
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-4 px-4">
            {/* 公式Xリンク */}
            <a
              href="https://x.com/yougo_web"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="You-Go Web制作（ユーゴー）公式X"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
            >
              <svg
                className="h-3.5 w-3.5 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>公式X（@yougo_web）</span>
            </a>

            {/* コピーライト */}
            <p>© {new Date().getFullYear()} You-Go Web制作（ユーゴー）</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
