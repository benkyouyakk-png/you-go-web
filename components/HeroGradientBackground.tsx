"use client";

export default function HeroGradientBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. 朝焼け（あたたかいオレンジ〜ピンク〜朝空のブルー） */}
      <div
        className="animate-day-morning absolute inset-0 bg-gradient-to-b from-sky-400 via-rose-400 to-amber-400"
      />

      {/* 2. 昼間（さわやかな晴天の青空〜エメラルド） */}
      <div
        className="animate-day-noon absolute inset-0 bg-gradient-to-b from-sky-500 via-blue-500 to-cyan-500"
      />

      {/* 3. 夕焼け（茜色のオレンジ〜赤紫〜黄昏の藍） */}
      <div
        className="animate-day-evening absolute inset-0 bg-gradient-to-b from-indigo-800 via-rose-600 to-amber-500"
      />

      {/* 4. 夜（落ち着いた深い夜空のネイビー〜紺色） */}
      <div
        className="animate-day-night absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900"
      />

      {/* 白い文字が昼間でもくっきり読めるようにする薄い保護ベール */}
      <div className="absolute inset-0 bg-slate-950/25" />
    </div>
  );
}
