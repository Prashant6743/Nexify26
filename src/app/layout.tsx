import type { Metadata } from "next";
import { Bungee, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpaceBackground from "@/components/SpaceBackground";
import "./globals.css";

const bungee = Bungee({
  subsets: ["latin"], weight: ["400"],
  variable: "--font-bungee"
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"], weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Nexify '26 | Launch Into The Future",
  description: "A 24-hour national-level cosmic hackathon organized by ALTA School of Technology at Sushant University. Build, orbit, and innovate your ideas into reality.",
  openGraph: {
    title: "Nexify '26 | Launch Into The Future",
    description: "Join the 24-hour cosmic innovation platform at Sushant University. Register for free and conquer the cosmos!",
    siteName: "Nexify '26",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexify '26 | Space-age Innovation Hackathon",
    description: "A 24-hour national-level cosmic hackathon organized by ALTA School of Technology.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bungee.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body text-text-primary bg-void min-h-screen antialiased relative flex flex-col">
        {/* Space background layers */}
        <SpaceBackground />
        <div className="nebula-orb-1" />
        <div className="nebula-orb-2" />
        <div className="nebula-orb-3" />
        {/* Dot grid */}
        <div className="fixed inset-0 bg-dots opacity-[0.4] pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <div className="overflow-x-hidden flex flex-col flex-grow">
            <main className="flex-grow pt-8 relative">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
