import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { games, getGame } from "@/lib/games";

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

/**
 * El emulador solo bloquea las teclas cuando el foco está en él y el juego ya
 * arrancó. Si no (cargando, con un menú abierto o tras pulsar fuera de la
 * imagen), las flechas y el espacio desplazaban la página que contiene el
 * iframe. Aquí se bloquean siempre y, si el foco se quedó en el body, vuelve al
 * juego para que las siguientes pulsaciones le lleguen.
 */
const KEEP_KEYS_IN_GAME = `(function () {
  var scrollKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "PageUp", "PageDown", "Home", "End"];
  function isEditable(el) {
    return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  }
  window.addEventListener("keydown", function (event) {
    if (event.key === "Tab" || event.ctrlKey || event.metaKey || event.altKey || isEditable(event.target)) return;
    if (scrollKeys.indexOf(event.key) !== -1) event.preventDefault();
    var game = document.getElementById("game");
    if (game && document.activeElement === document.body) game.focus({ preventScroll: true });
  });
})();`;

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
          <p className="mt-2 max-w-lg text-sm text-[var(--muted)]">
            Este juego todavia no esta marcado como listo en el catalogo.
          </p>
        </div>
      </main>
    );
  }

  const emulatorConfig = [
    `if (window.self !== window.top) document.documentElement.classList.add("in-frame");`,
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
    `window.EJS_color = "#2E3858";`,
    // El emulador busca su traducción con el idioma del navegador (es-419, es-MX…)
    // y en su CDN solo existe es-ES: sin fijarlo, pide un archivo que da 404.
    `window.EJS_language = "es-ES";`,
    KEEP_KEYS_IN_GAME,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <main className="embed-document relative">
      {/* Back button for mobile users who land directly on the embed page */}
      {/* (hidden when framed inside /play, which already has its own back link) */}
      <div className="embed-back absolute left-4 top-4 z-[99999]">
        <Link
          href="/"
          className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 text-sm font-medium text-white shadow-lg backdrop-blur-md transition-colors hover:bg-black/70"
        >
          <ArrowLeft className="size-4" />
          Atrás
        </Link>
      </div>

      <div className="ejs-stage">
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
