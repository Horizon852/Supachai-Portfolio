import type { Metadata, Viewport } from "next";
import { Syne, Manrope } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "800"], variable: "--f-syne" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-manrope" });

const description = "Full Stack Developer, Computer Engineering graduate. React, Next.js, Node.js. Selected projects and experience.";
export const metadata: Metadata = {
  title: "Supachai Butsua – Full Stack Developer",
  description,
  openGraph: { title: "Supachai Butsua – Full Stack Developer", description, type: "website" },
};
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#0b0b0e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" className={`${syne.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
