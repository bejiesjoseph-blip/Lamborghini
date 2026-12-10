import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
};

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
  metadataBase: new URL("https://lamborghini.bejiesjoseph.workers.dev"),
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
    url: "/",
    siteName: "Lamborghini Revuelto",
    locale: "en_US",
    images: [
      {
        url: "/images/lamborghini-sequence/1.jpg",
        width: 1280,
        height: 720,
        alt: "Lamborghini Revuelto V12 Hybrid Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lamborghini Revuelto | Beyond Performance",
    description: "The first V12 hybrid super sports car from Lamborghini.",
    images: ["/images/lamborghini-sequence/1.jpg"],
  },
  alternates: {
    canonical: "/",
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
