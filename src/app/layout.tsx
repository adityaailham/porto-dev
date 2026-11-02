import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { InteractiveGridBackground } from "@/components/InteractiveGridBackground";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aditya Ilham Ramadhan | Portfolio",
  description: "Web Developer · Strategy & Business · Technology & Product · Collaboration & Execution",
  icons: {
    icon: [
      { url: "/icon1.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon2.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon1.png" },
    ],
    apple: "/icon1.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.className} min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-black dark:text-zinc-100 antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <InteractiveGridBackground />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
