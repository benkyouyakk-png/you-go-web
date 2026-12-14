import Link from "next/link";
import HeroGradientBackground from "@/components/HeroGradientBackground";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tight text-slate-900">
            You-Go Web制作
            <span className="ml-2 text-xs font-normal text-slate-500">
              ユーゴー
            </span>
          </div>
          <Link
            href="/contact"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            無料相談・お問い合わせ
          </Link>
        </div>
      </header>

      {/* ファーストビュー */}
      <section className="relative overflow-hidden bg-slate-900 py-24 text-center text-white sm:py-32">
        <HeroGradientBackground />

        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="mb-5 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-slate-100 backdrop-blur-sm sm:text-sm">
            地域のお店・個人事業主さま向けホームページ制作
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-snug tracking-tight text-white sm:text-5xl sm:leading-tight">
            自らお店を経営する店主が作る、
            <br className="hidden sm:inline" />
            集客と予約につながるホームページ
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            千葉県松戸市で寝具店「べんきょう屋」を経営しながら、
            <br className="hidden sm:inline" />
            自店の集客・予約サイトを構築した経験をもとに、
            <br className="hidden sm:inline" />
            地域のお店に寄り添ったわかりやすいホームページを制作します。
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            {/* ▼ ここが新しくなった「料金を見る →→→」ボタンです ▼ */}
            <a
              href="#price"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-blue-500"
            >
              <span>料金を見る</span>
              <span className="ml-2 inline-flex items-center -space-x-1">
                <span className="inline-block animate-arrow-1">→</span>
                <span className="inline-block animate-arrow-2">→</span>
                <span className="inline-block animate-arrow-3">→</span>
              </span>
            </a>

            <a
              href="#works"
              className="rounded-lg border border-white/30 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              制作実績・サンプルを見る
            </a>
          </div>
        </div>
      </section>

      {/* 制作実績 */}
      <section id="works" className="border-t bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            制作実績・デモサイト
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm transition hover:shadow-md">
              <span className="inline-block rounded bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                自社実績
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                寝具店「べんきょう屋」公式サイト
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                来店予約フォーム・お知らせ更新機能を備えた店舗ホームページ。
              </p>
              <a
                href="https://benkyouya.net"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                サイトを見る →
              </a>
            </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm transition hover:shadow-md">
              <span className="inline-block rounded bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                制作実績
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                寝具専門店「ふとんのやまもり」公式サイト
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                創業60年の地域密着型寝具専門店のホームページ。店舗案内・取り扱い商品・お問い合わせ機能を搭載。
              </p>
              <a
                href="https://yamamori.org"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                サイトを見る →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* お問い合わせ専用ページへの案内 */}
      <section className="border-t bg-slate-100 py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            無料相談・お問い合わせ
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-slate-600 sm:text-base">
            「まずは話だけ聞いてみたい」「今のホームページを見直したい」など、お気軽にご連絡ください。
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-md transition hover:bg-blue-700"
          >
            お問い合わせフォームへ進む →
          </Link>
        </div>
      </section>
    </main>
  );
}
