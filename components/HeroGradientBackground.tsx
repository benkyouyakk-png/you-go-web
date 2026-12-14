"use client";

import { useState, useEffect } from "react";

const GRADIENTS = [
  // 1. ブルー系（知性・信頼感）
  "bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950",
  // 2. レッド系（情熱・温かみ・深いワインレッド）
  "bg-gradient-to-br from-slate-900 via-rose-950 to-red-950",
  // 3. グリーン系（安心感・成長・深いフォレストグリーン）
  "bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-950",
];

export default function HeroGradientBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // 5秒ごとに次のグラデーションへ切り替え
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % GRADIENTS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {GRADIENTS.map((gradientClass, index) => (
        <div
          key={index}
          // duration-[2500ms] で2.5秒かけてゆっくりフェードイン・フェードアウトさせる
          className={`absolute inset-0 transition-opacity duration-[2500ms] ease-in-out ${gradientClass} ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* 背景のさりげない光の装飾 */}
      <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
    </div>
  );
}
