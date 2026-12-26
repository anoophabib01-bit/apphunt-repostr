import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import RootContent from "./page-wrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Repostr — AI Video Repurposing",
  description:
    "Turn long-form video into short-form clips for TikTok, Reels, and Shorts",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <RootContent>{children}</RootContent>
      </body>
    </html>
  );
}
