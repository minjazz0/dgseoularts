import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });


export const metadata: Metadata = {
  title: "서울예술음악학원 | 수많은 합격생들이 선택한 No.1 아카데미",
  description: "과정이 증명하는 결과. 대구, 부산, 포항에서 최고의 강사진과 함께 실용음악(보컬, 미디, K-POP)의 꿈을 키우세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable}`}>
      <body className="flex flex-col min-h-screen font-sans antialiased bg-brand-dark text-white">

        <Header />

        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
