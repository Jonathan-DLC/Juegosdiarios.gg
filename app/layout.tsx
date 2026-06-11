import type { Metadata, Viewport } from "next";
import { Silkscreen, DM_Sans } from "next/font/google";
import "./globals.css";

const silkscreen = Silkscreen({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-silkscreen",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0e27",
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
    <html lang="es" className={`${silkscreen.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
