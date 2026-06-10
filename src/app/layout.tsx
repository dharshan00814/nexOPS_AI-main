import type { Metadata } from "next";
import { Inter, Space_Grotesk, Orbitron } from "next/font/google";
import "./globals.css";
import BackgroundGrid from "@/components/BackgroundGrid";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import BootLoaderWrapper from "@/components/BootLoaderWrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NexOps IQ - Futuristic Startup",
  description: "Building Future Technology: Websites, Apps, DevOps, Cloud, and Automation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${orbitron.variable}`}>
      <body className="antialiased min-h-screen flex flex-col relative selection:bg-brand-cyan/30 selection:text-white">
        <BackgroundGrid />
        <CustomCursor />
        
        <BootLoaderWrapper>
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
        </BootLoaderWrapper>
      </body>
    </html>
  );
}
