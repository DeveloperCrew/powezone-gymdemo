import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import BookingProvider from "@/components/booking/BookingProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "POWER ZONE | Unleash Your Potential",
  description: "Join a community where goals are crushed, strength is built, and potential becomes power.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body>
        {/* Without JS nothing would ever scroll-reveal, so show everything */}
        <noscript>
          <style>{`.reveal,.star-pop{opacity:1!important}.reveal .reveal-zoom{transform:none!important}.bar-fill{width:var(--w)!important}`}</style>
        </noscript>
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
