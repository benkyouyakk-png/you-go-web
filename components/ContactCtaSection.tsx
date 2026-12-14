import Link from "next/link";

export default function ContactCtaSection() {
  return (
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
  );
}
