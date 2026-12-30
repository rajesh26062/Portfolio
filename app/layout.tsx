import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const isVercelProduction = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  title: {
    default: "Rajesh | QA Engineering Portfolio",
    template: "%s | Rajesh",
  },
  description: "QA engineering portfolio with documented automation, API testing and project evidence.",
  robots: { index: isVercelProduction, follow: isVercelProduction },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/space-grotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
