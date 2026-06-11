import type { Metadata } from "next";
import { Prompt } from "next/font/google";

import { Navbar } from "@/components/Navbar";

import "./globals.css";

const prompt = Prompt({
  display: "swap",
  subsets: ["latin", "thai"],
  variable: "--font-prompt",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ระบบจัดการผู้ใช้งาน",
  description: "แบบทดสอบสัมภาษณ์นักพัฒนา Frontend สำหรับแอปจัดการผู้ใช้งาน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${prompt.variable} h-full antialiased`} lang="th">
      <body className={`${prompt.className} flex min-h-full flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
