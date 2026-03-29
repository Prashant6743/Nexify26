import type { Metadata } from "next";
import { Bungee, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  title: "Designathon '24 | Bigger. Grander. Wilder.",
  description: "An in-person action packed design hackathon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bungee.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body text-text-primary bg-void min-h-screen antialiased overflow-x-hidden relative flex flex-col bg-dots">
        <Navbar />
        <main className="flex-grow pt-8 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
