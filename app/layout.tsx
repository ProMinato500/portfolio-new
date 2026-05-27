import type { Metadata, Viewport } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Pradipta Nandi | Technical Consultant & Full-Stack Developer",
  description: "Portfolio of Pradipta Nandi, Technical Consultant and Software Engineer specializing in MERN stack, Python FastAPI, AI Agent systems (LangGraph, Agno.AI), and SRE Observability.",
  keywords: "Pradipta Nandi, Technical Consultant, Full-Stack Developer, AI Agent Platforms, LangGraph, Agno.AI, ValueLabs, Prometheus, Loki, Grafana, React.js, FastAPI, Node.js",
  authors: [{ name: "Pradipta Nandi" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#020205] text-gray-200 antialiased selection:bg-neon-blue/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
