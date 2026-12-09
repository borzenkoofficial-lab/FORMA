import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);

function clean(value: FormDataEntryValue | null, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { error: "Приём заявок временно не настроен. Позвоните нам или напишите в мессенджер." },
      { status: 503 }
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Не удалось прочитать данные формы." }, { status: 400 });
  }

  // A filled honeypot is treated as a successful no-op to avoid revealing the filter.
  if (clean(form.get("website"), 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(form.get("name"), 80);
  const phone = clean(form.get("phone"), 30);
  const service = clean(form.get("service"), 100);
  const message = clean(form.get("message"), 3000);
  const consent = form.get("consent") === "yes";

  if (name.length < 2 || phone.length < 7 || !service || !consent) {
    return NextResponse.json({ error: "Проверьте имя, телефон, направление и согласие на обработку данных." }, { status: 400 });
  }

  const attachment = form.get("attachment");
  if (attachment instanceof File && attachment.size > 0) {
    if (attachment.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Файл слишком большой. Максимальный размер — 8 МБ." }, { status: 413 });
    }
    if (!ALLOWED_TYPES.has(attachment.type)) {
      return NextResponse.json({ error: "Можно прикрепить JPG, PNG, WEBP или PDF." }, { status: 415 });
    }
  }

  const text = [
    "НОВАЯ ЗАЯВКА — FORMA",
    "",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Направление: ${service}`,
    `Описание: ${message || "Не указано"}`,
    `Время: ${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })} (Москва)`
  ].join("\n");

  try {
    const telegramForm = new FormData();
    telegramForm.set("chat_id", chatId);
    telegramForm.set("text", text);

    const hasAttachment = attachment instanceof File && attachment.size > 0;
    const endpoint = hasAttachment ? "sendDocument" : "sendMessage";

    if (hasAttachment) {
      telegramForm.set("document", attachment, attachment.name);
      telegramForm.set("caption", `Материалы к заявке: ${name}, ${phone}`);
    }

    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/${endpoint}`, {
      method: "POST",
      body: telegramForm,
      cache: "no-store"
    });
    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error("Telegram lead delivery failed", telegramResult?.description || telegramResponse.status);
      return NextResponse.json({ error: "Не удалось передать заявку. Попробуйте позже или свяжитесь с нами напрямую." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead delivery error", error);
    return NextResponse.json({ error: "Ошибка соединения при отправке заявки. Попробуйте позже." }, { status: 502 });
  }
}
