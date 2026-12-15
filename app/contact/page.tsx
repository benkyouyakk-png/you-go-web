import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "無料相談・お問い合わせ・アクセス｜You-Go Web制作（ユーゴー）",
  description:
    "You-Go Web制作への無料相談・お見積りはこちら。千葉県松戸市六高台（寝具店べんきょう屋内）を拠点に地域のお店のホームページ制作をサポートしています。",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-800">
      {/* ヘッダー */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-slate-900 hover:opacity-80 sm:text-xl"
          >
            You-Go Web制作
            <span className="ml-2 text-xs font-normal text-slate-500">
              ユーゴー
            </span>
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 sm:px-4 sm:py-2 sm:text-sm"
          >
            ← トップへ戻る
          </Link>
        </div>
      </header>

      {/* ページ見出し */}
      <section className="border-b bg-white py-10 text-center sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="mb-2 text-xs font-semibold text-blue-600 sm:text-sm">
            CONTACT & ACCESS
          </p>
          <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            無料相談・お問い合わせ・アクセス
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            「まずは話だけ聞いてみたい」「料金の目安を知りたい」「予約機能をつけたい」など、
            <br className="hidden sm:inline" />
            どんなことでもお気軽にご相談ください。
          </p>
        </div>
      </section>

      {/* お問い合わせフォーム */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="mb-6 text-center text-lg font-bold text-slate-900 sm:text-xl">
            メールでのご相談・お見積り依頼
          </h2>
          <ContactForm />
        </div>
      </section>

      {/* 拠点・アクセス案内 */}
      <section className="border-t bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="mb-8 text-center text-xl font-bold text-slate-900 sm:text-2xl">
            拠点・アクセス案内
          </h2>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {/* 情報テーブル */}
            <div className="rounded-xl border bg-slate-50 p-5 sm:p-6">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-bold text-slate-900">屋号・事業名</dt>
                  <dd className="mt-1 text-slate-700">
                    You-Go Web制作（ユーゴー）
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-900">所在地</dt>
                  <dd className="mt-1 text-slate-700">
                    〒270-2203
                    <br />
                    千葉県松戸市六高台4-134-3（寝具店 べんきょう屋内）
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-900">営業時間・定休日</dt>
                  <dd className="mt-1 text-slate-700">
                    10:00〜18:00（定休日：火曜日）
                    <br />
                    <span className="text-xs text-slate-500">
                      ※メールフォームからは24時間受け付けております。
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-900">対応エリア</dt>
                  <dd className="mt-1 text-slate-700">
                    千葉県松戸市・柏市・流山市・市川市・鎌ケ谷市など近隣エリア
                    <br />
                    <span className="text-xs text-slate-500">
                      ※対面でのお打ち合わせ（店舗でのご相談・出張）のほか、オンライン相談は全国対応可能です。
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Googleマップ埋め込み */}
            <div className="min-h-[280px] max-w-full overflow-hidden rounded-xl border bg-slate-100">
              <iframe
                title="You-Go Web制作（千葉県松戸市六高台4-134-3）の地図"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3236.165142705954!2d139.98956791127463!3d35.795878923552976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018824738abd863%3A0xbec36d1d3316f9af!2z44CSMjcwLTIyMDMg5Y2D6JGJ55yM5p2-5oi45biC5YWt6auY5Y-w77yU5LiB55uu77yR77yT77yU4oiS77yTIOOCsOODrOODvOOCueWFreWunw!5e0!3m2!1sja!2sjp!4v1797313877766!5m2!1sja!2sjp"
                className="h-full min-h-[280px] w-full max-w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
