import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";

import "@fontsource-variable/manrope";
import "./portfolio.css";
import { SignatureLoader } from "@/components/ui/signature-loader";
import { Header } from "@/components/ui/header";
import { ArrowUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Naseer's Portfolio",
  description: "Browse around to get to know Naseer a little better",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="portfolio" id="top">
          <div className="wrap">
            <SignatureLoader />
            <Header />
            <main>{children}</main>
            <footer>
              Naseer Ahmed Khan
              <a href="#top">Back to top <ArrowUp size={16} /></a>
            </footer>
          </div>
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
