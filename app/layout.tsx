"use strict";

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Rajesh Choudhary | Software Engineer & Creator",
  description: "Digital headquarters of Rajesh Choudhary — Software Engineer, QA Specialist, and Creator of Rajesh Talks.",
  keywords: ["Rajesh Choudhary", "Software Engineer", "QA Engineer", "Rajesh Talks", "Portfolio", "Next.js", "React", "TypeScript"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="bg-zinc-950 text-zinc-100 min-h-full flex flex-col font-sans antialiased selection:bg-amber-500 selection:text-zinc-950">
        <Navbar />
        {/* Main wrapper with top padding to offset fixed Navbar (h-16) */}
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
        <script dangerouslySetInnerHTML={{__html:"window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};"}} />
        <script defer src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
