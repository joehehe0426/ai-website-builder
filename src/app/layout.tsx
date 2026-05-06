import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Website Builder - Build Stunning Websites with AI",
  description:
    "Create beautiful, responsive websites in minutes with the power of AI. Prompt-to-code, smart templates, and one-click deploy.",
  keywords: [
    "AI website builder",
    "website builder",
    "AI design",
    "prompt to code",
    "web development",
  ],
  openGraph: {
    title: "AI Website Builder",
    description: "Build stunning websites with the power of AI.",
    type: "website",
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
      className={`${inter.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
