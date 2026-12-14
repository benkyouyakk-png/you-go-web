import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  shopName: z.string().optional(),
  email: z.string().email("正しいメールアドレスを入力してください"),
  phone: z.string().optional(),
  message: z.string().min(5, "ご相談内容を5文字以上で入力してください"),
});

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !toEmail || !fromEmail) {
      console.error("Missing Resend environment variables");
      return NextResponse.json(
        { error: "メール送信の設定が完了していません。" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { name, shopName, email, phone, message } = parsed.data;

    // 1. 自分（You-Go Web制作）宛ての通知メール
    const { error: adminError } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `【お問い合わせ】${shopName ? `${shopName} ` : ""}${name}様より`,
      text: [
        "ホームページから新しいお問い合わせがありました。",
        "",
        `■ お名前：${name}`,
        `■ 店舗・会社名：${shopName || "（未入力）"}`,
        `■ メールアドレス：${email}`,
        `■ 電話番号：${phone || "（未入力）"}`,
        "",
        "■ ご相談内容：",
        message,
      ].join("\n"),
    });

    if (adminError) {
      console.error("Admin mail error:", adminError);
      return NextResponse.json(
        { error: "メールの送信に失敗しました。時間をおいて再度お試しください。" },
        { status: 500 }
      );
    }

    // 2. お客様への自動返信メール
    await resend.emails.send({
      from: fromEmail,
      to: [email],
      subject: "【You-Go Web制作】お問い合わせありがとうございます",
      text: [
        `${name} 様`,
        "",
        "この度はお問い合わせいただき、誠にありがとうございます。",
        "以下の内容で受け付けいたしました。内容を確認のうえ、2営業日以内にご連絡いたします。",
        "",
        "----------------------------------------",
        `お名前：${name}`,
        `店舗・会社名：${shopName || "（未入力）"}`,
        `メールアドレス：${email}`,
        `電話番号：${phone || "（未入力）"}`,
        `ご相談内容：\n${message}`,
        "----------------------------------------",
        "",
        "You-Go Web制作（ユーゴー）",
        "https://you-go.cc",
      ].join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました。" },
      { status: 500 }
    );
  }
}
