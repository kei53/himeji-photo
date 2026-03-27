import type { Metadata } from "next";
import { Cormorant_Garamond, Zen_Kaku_Gothic_New, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const zen = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-zen",
  display: "swap",
});

const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-shippori",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Himeji Castle Photo Experience | Professional Photography in Japan",
  description:
    "Professional kimono photography at Himeji Castle — Japan's UNESCO World Heritage fortress. Book your session today.",
  keywords: [
    "Himeji Castle",
    "photography",
    "kimono",
    "Japan",
    "tourist photography",
    "姫路城",
  ],
  openGraph: {
    title: "Himeji Castle Photo Experience",
    description:
      "Capture timeless memories at Japan's greatest castle in traditional kimono.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${zen.variable} ${shippori.variable}`}>
      <body>{children}</body>
    </html>
  );
}
