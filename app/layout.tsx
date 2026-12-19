import type { Metadata } from "next";
import "./globals.css";
import { assetPath } from "./site-config";

export const metadata: Metadata = {
  title: "ZooEzha — зоомагазин в ЦУМе, Минск",
  description:
    "Корма, лакомства и аксессуары для кошек, собак, птиц, рыбок и грызунов. Заходите в ZooEzha на 3 этаже ЦУМа в Минске.",
  icons: { icon: assetPath("/images/hedgehog.png") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
