import type { Metadata } from "next";
import { Inter, Tilt_Warp, Lalezar } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const tiltWarp = Tilt_Warp({
  variable: "--font-tilt-warp",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gustavo Luiz Gregorio — Full Stack Developer",
  description:
    "Portfolio de Gustavo Luiz Gregorio, desenvolvedor Full Stack focado em C# ASP.NET Core, React, Next.js, Node e automações. Estudante de Análise e Desenvolvimento de Sistemas no IFPR.",
  keywords: [
    "Gustavo Luiz Gregorio",
    "Full Stack Developer",
    "ASP.NET Core",
    "React",
    "Next.js",
    "Node",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Gustavo Luiz Gregorio" }],
  openGraph: {
    title: "Gustavo Luiz Gregorio — Full Stack Developer",
    description:
      "Desenvolvedor Full Stack focado em C# ASP.NET Core, React, Next.js, Node e automações.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gustavo Luiz Gregorio — Full Stack Developer",
    description:
      "Desenvolvedor Full Stack focado em C# ASP.NET Core, React, Next.js, Node e automações.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${tiltWarp.variable} ${lalezar.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
