import type { Metadata, Viewport } from "next";
import { Bungee, Rubik } from "next/font/google";
import "./globals.css";

const bungee = Bungee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bungee",
  display: "swap",
});

const rubik = Rubik({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#141A2E",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Juegosdiarios.gg - Juega Juegos Retro Gratis",
    template: "%s | Juegosdiarios.gg",
  },
  description: "Juega juegos retro clásicos de NES, SNES, Game Boy Advance y más gratis en tu navegador con EmulatorJS.",
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    title: "Juegosdiarios.gg",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${bungee.variable} ${rubik.variable}`}>
      <body>{children}</body>
    </html>
  );
}
