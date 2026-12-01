import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lamborghini Revuelto | Beyond Performance | Official Showcase",
  description:
    "The first V12 HPEV (High Performance Electrified Vehicle) hybrid super sports car. Experience cinematic automotive scrollytelling engineering.",
  keywords: [
    "Lamborghini",
    "Revuelto",
    "V12 Hybrid",
    "Super Sports Car",
    "Automobili Lamborghini",
    "Hypercar",
  ],
  openGraph: {
    title: "Lamborghini Revuelto | Beyond Performance",
    description: "The first V12 hybrid super sports car from Lamborghini.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} scroll-smooth dark`}>
      <body className="bg-lamborghini-black text-white font-rajdhani antialiased selection:bg-lamborghini-yellow selection:text-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
