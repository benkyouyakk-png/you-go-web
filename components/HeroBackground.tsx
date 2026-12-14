"use client";

import { useEffect, useState } from "react";

const IMAGES = [
  "/images/tope-1.jpg",
  "/images/tope-2.jpg",
  "/images/tope-3.jpg",
];

export default function HeroBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        setPrevIndex(prev);
        return (prev + 1) % IMAGES.length;
      });
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ふわっと現れながらズームアウトする専用アニメーション */}
      <style>{`
        @keyframes heroZoomFadeIn {
          0% {
            opacity: 0;
            transform: scale(1.1);
          }
          22% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-hero-slide {
          animation: heroZoomFadeIn 7s ease-out forwards;
        }
      `}</style>

      {IMAGES.map((src, index) => {
        const isActive = index === currentIndex;
        const isPrev = index === prevIndex;

        // 表示中・1つ前の画像以外は非表示
        if (!isActive && !isPrev) return null;

        return (
          <div
            key={`${src}-${isActive ? "active" : "prev"}`}
            style={{ backgroundImage: `url('${src}')` }}
            className={`absolute inset-0 bg-cover bg-center ${
              isActive
                ? "z-10 animate-hero-slide"
                : "z-0 scale-100 opacity-100"
            }`}
          />
        );
      })}

      {/* 文字を読みやすくするための白い半透明フィルター */}
      <div className="relative z-20 h-full w-full bg-white/60" />
    </div>
  );
}
