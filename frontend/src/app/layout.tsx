import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, Press_Start_2P } from "next/font/google";
import { siteConfig } from "@/lib/config";
import { stageFitScript } from "@/lib/stage";
import "./globals.css";

const pixelify = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pressStart = Press_Start_2P({
  variable: "--font-arcade",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Rust + Next.js word guessing game`,
  description: siteConfig.description,
};

export const viewport: Viewport = {
  themeColor: "#0b0a1f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The fit script sets --fit / data-fit on <html> before hydration.
    <html lang="en" className={`${pixelify.variable} ${pressStart.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: stageFitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
