import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_Devanagari, Noto_Sans_Telugu } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeContext";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-deva",
  subsets: ["devanagari"],
  weight: ["500", "600", "700", "800"],
});

const notoTelugu = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Insuro — Insurance, by default.",
  description:
    "AI insurance expert for Bharat. Decode policy fine print in English, हिन्दी & తెలుగు, see real cover value, get voice quotes, and fight claims with citations.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Insuro",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0A0F2C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoDevanagari.variable} ${notoTelugu.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
