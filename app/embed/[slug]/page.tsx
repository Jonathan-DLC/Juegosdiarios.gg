import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { games, getGame } from "@/lib/games";
import { getVirtualGamepadConfig } from "@/lib/virtualGamepad";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return games.map((game) => ({
    slug: game.slug,
  }));
}

/** Mobile-optimised viewport: no zoom, no pull-to-refresh */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  return {
    title: game ? `${game.title} — Jugar` : "Jugar",
    robots: { index: false, follow: false },
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
    },
    other: {
      "mobile-web-app-capable": "yes",
    },
  };
}

export default async function EmbedPage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGame(slug);

  if (!game) {
    notFound();
  }

  if (game.status !== "ready") {
    return (
      <main className="embed-document flex min-h-screen items-center justify-center p-6 text-center">
        <div>
          <h1 className="text-xl font-bold">ROM pendiente</h1>
          <p className="mt-2 max-w-lg text-sm text-[color:var(--muted)]">
            Este juego todavia no esta marcado como listo en el catalogo.
          </p>
        </div>
      </main>
    );
  }

  // Build the virtual-gamepad config for this core
  const gamepadConfig = getVirtualGamepadConfig(game.core);

  const emulatorConfig = [
    `window.EJS_player = "#game";`,
    `window.EJS_core = ${JSON.stringify(game.core)};`,
    `window.EJS_gameUrl = ${JSON.stringify(game.romUrl)};`,
    `window.EJS_gameName = ${JSON.stringify(game.title)};`,
    `window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";`,
    game.biosUrl ? `window.EJS_biosUrl = ${JSON.stringify(game.biosUrl)};` : "",
    game.biosUrl && ["mame", "arcade"].includes(game.core)
      ? `window.EJS_dontExtractBIOS = true;`
      : "",
    game.threads ? `window.EJS_threads = true;` : "",
    `window.EJS_startOnLoaded = true;`,
    `window.EJS_color = "#0a0e27";`,
    // Force virtual gamepad on touch devices
    `window.EJS_defaultControls = true;`,
    // Custom gamepad layout per core
    gamepadConfig
      ? `window.EJS_VirtualGamepadSettings = ${JSON.stringify(gamepadConfig)};`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <main className="embed-document">
      {/* Landscape lock overlay for portrait mode on mobile */}
      <div className="rotate-device-overlay" aria-hidden="true">
        <div className="rotate-device-content">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="rotate-device-icon"
          >
            <path d="M4 7v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2Z" />
            <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>
          <p>Gira tu teléfono para jugar</p>
          <span className="rotate-device-arrow">📱↪️</span>
        </div>
      </div>

      <div className="ejs-stage h-screen w-screen">
        <div id="game" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: emulatorConfig }} />
      <Script
        id="emulatorjs-loader"
        src="https://cdn.emulatorjs.org/stable/data/loader.js"
        strategy="afterInteractive"
      />
    </main>
  );
}
