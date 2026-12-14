import HeroBackground from "@/components/HeroBackground";


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* ヘッダー */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tight text-slate-900">
            You-Go Web制作
            <span className="ml-2 text-xs font-normal text-slate-500">
              ユーゴー
            </span>
          </div>
          <a
            href="#contact"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            無料相談・お問い合わせ
          </a>
        </div>
      </header>

      {/* ファーストビュー */}
            {/* ファーストビュー（3枚ズームアウト切り替え背景付き） */}
      <section className="relative overflow-hidden py-24 text-center">
        <HeroBackground />

        <div className="relative z-30 mx-auto max-w-5xl px-6">
          <p className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-800">
            地域のお店・個人事業主さま向けホームページ制作
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
            自らお店を経営する店主が作る、
            <br className="hidden sm:inline" />
            集客と予約につながるホームページ
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            千葉県松戸市で寝具店「べんきょう屋」を経営しながら、自店の集客・予約サイトを構築した経験をもとに、地域のお店に寄り添ったわかりやすいホームページを制作します。
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-sm hover:bg-blue-700"
            >
              まずは無料で相談する
            </a>
            <a
              href="#works"
              className="rounded-lg border border-slate-300 bg-white px-8 py-4 text-base font-bold text-slate-700 hover:bg-slate-100"
            >
              制作実績・サンプルを見る
            </a>
          </div>
        </div>
      </section>


      {/* 制作実績（仮枠） */}
      <section id="works" className="border-t bg-white py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            制作実績・デモサイト
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border p-6">
              <span className="text-xs font-semibold text-blue-600">自社実績</span>
              <h3 className="mt-1 text-lg font-bold">寝具店「べんきょう屋」公式サイト</h3>
              <p className="mt-2 text-sm text-slate-600">
                来店予約フォーム・お知らせ更新機能を備えた店舗ホームページ。
              </p>
              <a
                href="https://benkyouya.net"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
              >
                サイトを見る →
              </a>
            </div>
            <div className="rounded-xl border p-6">
              <span className="text-xs font-semibold text-emerald-600">サンプル</span>
              <h3 className="mt-1 text-lg font-bold">地域店舗向けデモサイト（順次追加予定）</h3>
              <p className="mt-2 text-sm text-slate-600">
                美容室・飲食店・お弁当屋など、業種に合わせた見やすいデザインをご提案します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* お問い合わせ（仮枠） */}
           {/* ファーストビュー（背景画像＋半透明の白オーバーレイ） */}
      <section
        className="relative bg-cover bg-center py-24 text-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        {/* 文字を読みやすくするための白い半透明フィルター */}
        <div className="absolute inset-0 bg-white/85" />

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <p className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-800">
            地域のお店・個人事業主さま向けホームページ制作
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
            自らお店を経営する店主が作る、
            <br className="hidden sm:inline" />
            集客と予約につながるホームページ
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            千葉県松戸市で寝具店「べんきょう屋」を経営しながら、自店の集客・予約サイトを構築した経験をもとに、地域のお店に寄り添ったわかりやすいホームページを制作します。
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-sm hover:bg-blue-700"
            >
              まずは無料で相談する
            </a>
            <a
              href="#works"
              className="rounded-lg border border-slate-300 bg-white px-8 py-4 text-base font-bold text-slate-700 hover:bg-slate-100"
            >
              制作実績・サンプルを見る
            </a>
          </div>
        </div>
      </section>


      {/* フッター */}
      <footer className="border-t bg-white py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} You-Go Web制作（ユーゴー）
      </footer>
    </main>
  );
}
