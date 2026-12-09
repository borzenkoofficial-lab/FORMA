import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMA — строительная бригада в Москве и области",
  description:
    "Демонтаж, строительные и отделочные работы, монтаж и сборка в Москве и Московской области. Работаем своей бригадой, напрямую с заказчиком.",
  openGraph: {
    title: "FORMA — не посредники. Исполнители.",
    description:
      "Строительная команда FORMA. Демонтаж, строительные и отделочные работы, монтаж и сборка.",
    type: "website",
    locale: "ru_RU"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
