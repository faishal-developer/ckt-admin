import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Circuit Point BD - Admin Dashboard",
  description: "Production-grade Next.js Admin Dashboard for Circuit Point BD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased overflow-x-hidden`}>
      <body className="min-h-full flex flex-col font-sans bg-[#F1F4F7] text-[#1E293B] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
