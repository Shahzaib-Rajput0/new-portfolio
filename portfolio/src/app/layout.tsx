import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shahzaib Amjad | Fullstack Developer",
  description: "Portfolio of Shahzaib Amjad, a Fullstack Developer specializing in React, Node.js, MERN Stack, and AI-powered applications.",
  keywords: ["Fullstack Developer", "React", "Node.js", "MERN Stack", "AI", "Portfolio"],
  authors: [{ name: "Shahzaib Amjad" }],
  openGraph: {
    title: "Shahzaib Amjad | Fullstack Developer",
    description: "Portfolio of Shahzaib Amjad, a Fullstack Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-[#0f0f0f] text-white`}>
        {children}
      </body>
    </html>
  );
}
