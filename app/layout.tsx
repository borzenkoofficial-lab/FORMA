import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMA — строительная бригада в Москве и области",
  description:
    "Демонтаж, электромонтаж и отделочные работы в Москве и Московской области. Работаем своей бригадой, напрямую с заказчиком.",
  metadataBase: new URL("https://forma.build"),
  openGraph: {
    title: "FORMA — не посредники. Исполнители.",
    description:
      "Частная строительная бригада. Демонтаж, электрика и отделочные работы.",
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
