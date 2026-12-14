import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
          You-Go Web制作
          <span className="ml-2 text-xs font-normal text-slate-500">
            ユーゴー
          </span>
        </Link>
        <Link
          href="/contact"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          無料相談・お問い合わせ
        </Link>
      </div>
    </header>
  );
}
