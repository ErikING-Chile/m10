import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M10 - Grúas Torre y Grúas Móviles",
  description: "Arriendo de grúas torre, grúas móviles, alzaprimas y andamios. Seguridad y experiencia en sus proyectos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={clsx(inter.variable, oswald.variable, "antialiased flex flex-col min-h-screen")}>
        <TopBar />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
