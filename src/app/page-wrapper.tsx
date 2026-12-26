"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/animations/PageTransition";

export default function RootContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  if (isDashboard) {
    return (
      <>
        <Navbar />
        {children}
      </>
    );
  }

  return (
    <PageTransition>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </PageTransition>
  );
}
