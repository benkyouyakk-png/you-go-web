export default function WorksSection() {
  return (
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
  );
}
