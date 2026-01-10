import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Ashraf Kahlout | Software Engineer",
  description:
    "Computer Engineering graduate specializing in modern web development and AI-driven applications.",
  keywords: [
    "Ashraf Kahlout",
    "Software Engineer",
    "Next.js Portfolio",
    "Frontend Engineer",
    "AI Engineer",
  ],
  authors: [{ name: "Ashraf Kahlout" }],
};


import Cursor from "@/components/ui/Cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased selection:bg-aura-purple/30 selection:text-white`}>
        <div className="aura-bg" aria-hidden="true" />
        <Cursor />
        <SmoothScrollProvider>
          <main className="relative z-10 min-h-screen">
            {children}
          </main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
