"use client";

export default function FlyingCrane() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {/* 親鶴：左下から右上へ斜めに飛んでいく軌道 */}
      <div className="animate-crane-fly absolute bottom-[12%] -left-24">
        <svg
          width="88"
          height="66"
          viewBox="0 0 120 90"
          fill="none"
          xmlns="http://w3.org"
          className="opacity-90 drop-shadow-md"
        >
          {/* 奥の羽根 */}
          <path
            d="M55 45 C40 20, 20 15, 10 25 C25 32, 40 42, 55 45 Z"
            fill="#CBD5E1"
            className="origin-[55px_45px] animate-wing-back"
          />
          {/* 胴体・首・頭（右向き） */}
          <path
            d="M25 52 Q50 45 75 46 Q92 46 102 35 Q106 31 110 34 L118 36 L109 38 Q103 42 95 48 Q75 56 45 55 Z"
            fill="#FFFFFF"
          />
          {/* 丹頂（頭の赤いワンポイント） */}
          <circle cx="106" cy="33" r="2.2" fill="#EF4444" />
          {/* 尾羽の黒 */}
          <path d="M25 52 Q33 49 38 53 Q31 55 25 52 Z" fill="#0F172A" />
          {/* 手前の羽根 */}
          <path
            d="M60 47 C45 15, 22 5, 5 18 C25 28, 42 40, 60 47 Z"
            fill="#FFFFFF"
            className="origin-[60px_47px] animate-wing-front"
          />
        </svg>
      </div>

      {/* 子鶴：親鶴の少し後ろ下から、速い羽ばたきで追いかける */}
            {/* 子鶴：親鶴よりさらに左後ろ（-left-44）から出発して追いかける */}
      <div className="animate-crane-fly-child absolute bottom-[6%] -left-44">

        <svg
          width="54"
          height="40"
          viewBox="0 0 120 90"
          fill="none"
          xmlns="http://w3.org"
          className="opacity-90 drop-shadow-md"
        >
          {/* 奥の羽根（羽ばたき速め） */}
          <path
            d="M55 45 C40 20, 20 15, 10 25 C25 32, 40 42, 55 45 Z"
            fill="#CBD5E1"
            className="origin-[55px_45px] animate-wing-back-fast"
          />
          {/* 胴体・首・頭 */}
          <path
            d="M25 52 Q50 45 75 46 Q92 46 102 35 Q106 31 110 34 L118 36 L109 38 Q103 42 95 48 Q75 56 45 55 Z"
            fill="#FFFFFF"
          />
          {/* 丹頂 */}
          <circle cx="106" cy="33" r="2.2" fill="#EF4444" />
          {/* 尾羽の黒 */}
          <path d="M25 52 Q33 49 38 53 Q31 55 25 52 Z" fill="#0F172A" />
          {/* 手前の羽根（羽ばたき速め） */}
          <path
            d="M60 47 C45 15, 22 5, 5 18 C25 28, 42 40, 60 47 Z"
            fill="#FFFFFF"
            className="origin-[60px_47px] animate-wing-front-fast"
          />
        </svg>
      </div>
    </div>
  );
}
