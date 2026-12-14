import Link from "next/link";

export default function PriceSection() {
  return (
    <section id="price" className="border-t bg-slate-50 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-3 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          わかりやすい料金プラン
        </h2>
        <p className="mb-12 text-center text-sm text-slate-600 sm:text-base">
          お店の規模や目的に合わせて2つの基本プランをご用意しています。
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {/* プラン1：基本ホームページ制作 */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="inline-block w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              まずは名刺代わりに
            </span>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              基本ホームページ制作プラン
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              店舗案内・アクセス・お問い合わせフォームを備えた標準的なサイトです。
            </p>

            <div className="my-6 border-y border-slate-100 py-5">
              <div className="flex items-baseline">
                <span className="text-sm font-medium text-slate-500">制作費：</span>
                <span className="ml-2 text-3xl font-extrabold text-slate-900">
                  ¥60,000
                </span>
                <span className="ml-1 text-xs text-slate-500">（税込）</span>
              </div>
              <div className="mt-3 flex items-baseline">
                <span className="text-sm font-medium text-slate-500">
                  月額サポート・管理費：
                </span>
                <span className="ml-2 text-xl font-bold text-blue-600">
                  ¥1,000
                </span>
                <span className="ml-1 text-xs text-slate-500">
                  /月（年払い ¥12,000）
                </span>
              </div>
            </div>

            <ul className="mb-8 flex-1 space-y-3 text-sm text-slate-700">
              <li className="flex items-start">
                <span className="mr-2 font-bold text-blue-600">✓</span>
                <span>公開時の構成・デザイン修正は無料</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 font-bold text-blue-600">✓</span>
                <span>公開翌月からの文字・写真修正は ¥3,000〜</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 font-bold text-blue-600">✓</span>
                <span>スマホ対応・お問い合わせメール機能付き</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="block w-full rounded-lg border border-blue-600 bg-white py-3 text-center text-sm font-bold text-blue-600 transition hover:bg-blue-50"
            >
              このプランについて相談する
            </Link>
          </div>

          {/* プラン2：予約システム付きサイト制作 */}
          <div className="relative flex flex-col rounded-2xl border-2 border-blue-600 bg-white p-8 shadow-md">
            <span className="absolute -top-3.5 right-6 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
              集客・予約におすすめ
            </span>
            <span className="inline-block w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              24時間ネット予約対応
            </span>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              予約システム付きサイト制作プラン
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              カレンダーからの来店予約・予約管理機能を備えた集客特化型サイトです。
            </p>

            <div className="my-6 border-y border-slate-100 py-5">
              <div className="flex items-baseline">
                <span className="text-sm font-medium text-slate-500">制作費：</span>
                <span className="ml-2 text-3xl font-extrabold text-slate-900">
                  ¥80,000
                </span>
                <span className="ml-1 text-xs text-slate-500">（税込）</span>
              </div>
              <div className="mt-3 flex items-baseline">
                <span className="text-sm font-medium text-slate-500">
                  月額サポート・管理費：
                </span>
                <span className="ml-2 text-xl font-bold text-blue-600">
                  ¥3,000
                </span>
                <span className="ml-1 text-xs text-slate-500">
                  /月（年払い ¥36,000）
                </span>
              </div>
            </div>

            <ul className="mb-8 flex-1 space-y-3 text-sm text-slate-700">
              <li className="flex items-start">
                <span className="mr-2 font-bold text-blue-600">✓</span>
                <span>公開時の構成・デザイン修正は無料</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 font-bold text-blue-600">✓</span>
                <span>公開翌月からの文字・写真修正は ¥3,000〜</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 font-bold text-blue-600">✓</span>
                <span>24時間受付の来店予約カレンダー・自動通知メール付き</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="block w-full rounded-lg bg-blue-600 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              このプランについて相談する
            </Link>
          </div>
        </div>

        {/* ドメイン・共通の注釈 */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
          <p className="font-bold text-slate-800">
            ※ 独自ドメイン取得費用について
          </p>
          <p className="mt-1 leading-relaxed">
            お店の専用URL（例：〇〇.com や 〇〇.jp など）の取得・更新費用は別途実費がかかります（Cloudflare等のドメイン管理サービスで年間 ¥1,500 程度〜）。取得手続きも分かりやすくサポートいたしますのでご安心ください。
          </p>
        </div>
      </div>
    </section>
  );
}
