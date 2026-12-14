"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [shopName, setShopName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, shopName, email, phone, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "送信に失敗しました。");
        return;
      }

      setStatus("success");
      setName("");
      setShopName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("通信エラーが発生しました。もう一度お試しください。");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center sm:p-8">
        <h3 className="text-xl font-bold text-emerald-900">
          お問い合わせを受け付けました
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-emerald-800">
          ご連絡ありがとうございます。自動返信メールをお送りしましたのでご確認ください。
          <br />
          内容を確認のうえ、2営業日以内にご連絡いたします。
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-lg border border-emerald-600 bg-white px-5 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-100"
        >
          別のお問い合わせを送る
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border bg-white p-4 text-left shadow-sm sm:p-8"
    >
      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-bold text-slate-800">
          お名前 <span className="ml-1 rounded bg-red-100 px-1.5 py-0.5 text-xs text-red-700">必須</span>
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例：山田 太郎"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-slate-800">
          店舗名・会社名 <span className="ml-1 text-xs font-normal text-slate-500">（任意）</span>
        </label>
        <input
          type="text"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          placeholder="例：美容室〇〇 / 〇〇食堂"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-slate-800">
          メールアドレス <span className="ml-1 rounded bg-red-100 px-1.5 py-0.5 text-xs text-red-700">必須</span>
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="例：info@example.com"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-slate-800">
          お電話番号 <span className="ml-1 text-xs font-normal text-slate-500">（任意）</span>
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="例：090-1234-5678"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-slate-800">
          ご相談内容 <span className="ml-1 rounded bg-red-100 px-1.5 py-0.5 text-xs text-red-700">必須</span>
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="「まずは話だけ聞いてみたい」「料金の目安を知りたい」「予約機能をつけたい」など、お気軽にご記入ください。"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base focus:border-blue-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-blue-600 py-3.5 text-base font-bold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
      >
        {status === "submitting" ? "送信中..." : "この内容で無料相談を申し込む"}
      </button>
    </form>
  );
}
