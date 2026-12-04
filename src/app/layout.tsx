import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "InteractUp Nexus — Reimagining Youth Leadership & Opportunity",
    template: "%s | InteractUp Nexus",
  },
  description:
    "InteractUp is a national-level youth NGO empowering students, colleges, companies, and founders through speaking arenas, university immersions, wellness circles, and national competitions.",
  openGraph: {
    title: "InteractUp Nexus — Reimagining Youth Leadership & Opportunity",
    description:
      "Accelerating Potential across 5,000+ members and 45+ premier colleges. Explore opportunities, New Delhi University Immersion, 30s Speak Booth, and partnerships.",
    type: "website",
    locale: "en_IN",
    siteName: "InteractUp Nexus",
  },
  twitter: {
    card: "summary_large_image",
    title: "InteractUp Nexus",
    description:
      "A next-generation youth opportunity and innovation ecosystem for students, colleges, brands, and founders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${plusJakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Navbar />
          <CommandPalette />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
