import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Joey for NHS | Paediatric Virtual Care for Trusts & ICBs",
  description:
    "Commission Joey to provide NHS-trained paediatric virtual care to your registered population via WhatsApp. Reduce GP demand, improve access, and deliver measurable outcomes.",
  keywords: [
    "NHS",
    "ICB",
    "paediatric care",
    "virtual care",
    "demand deflection",
    "WhatsApp healthcare",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
