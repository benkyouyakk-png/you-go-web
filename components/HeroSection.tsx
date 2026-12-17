"use client";

import dynamic from "next/dynamic";
import HeroGradientBackground from "@/components/HeroGradientBackground";
import FlyingCrane from "@/components/FlyingCrane";

// 3D折り鶴をブラウザ表示後に読み込む（初期表示の高速化）
const OrigamiCrane3D = dynamic(() => import("@/components/OrigamiCrane3D"), {
  ssr: false,
});

// 3Dキャッチコピーもブラウザ表示後に読み込む
const Hero3DTitle = dynamic(() => import("@/components/Hero3DTitle"), {
  ssr: false,
  loading: () => (
    <h1 className="mb-6 text-3xl font-bold leading-snug tracking-tight text-white sm:text-5xl sm:leading-tight">
      自らお店を経営する店主が作る、
      <br className="hidden sm:inline" />
      集客と予約につながるホームページ
    </h1>
  ),
});

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 pt-24 pb-32 text-center text-white sm:pt-32 sm:pb-36">
      <HeroGradientBackground />
      <FlyingCrane />
      <OrigamiCrane3D />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <p className="mb-5 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-slate-100 backdrop-blur-sm sm:text-sm">
          地域のお店・個人事業主さま向けホームページ制作
        </p>

        {/* ここがWebGPUの立体タイトルに置き換わります */}
        <Hero3DTitle />

        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          千葉県松戸市で寝具店「べんきょう屋」を経営しながら、
          <br className="hidden sm:inline" />
          自店の集客・予約サイトを構築した経験をもとに、
          <br className="hidden sm:inline" />
          地域のお店に寄り添ったわかりやすいホームページを制作します。
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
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
  );
}
