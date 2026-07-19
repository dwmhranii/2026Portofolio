import type { Metadata } from "next";
import { Syne, Space_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dwi Maharani Purwati — Backend Developer & Cloud Engineer",
  description:
    "Portfolio of Dwi Maharani Purwati — Backend Developer, Cloud Engineer, and AI Enthusiast. Distinction Graduate Bangkit Academy by Google.",
  keywords: ["Dwi Maharani Purwati","Backend Developer","Cloud Engineer","Golang","GCP","Machine Learning","Portfolio"],
  authors: [{ name: "Dwi Maharani Purwati", url: "https://github.com/dwmhranii" }],
  openGraph: {
    title: "Dwi Maharani Purwati — Backend Developer & Cloud Engineer",
    description: "Portfolio of Dwi Maharani Purwati — Backend Developer, Cloud Engineer, and AI Enthusiast.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${syne.variable} ${spaceMono.variable}`}>
      <body className="antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
