"use client";

import { ExternalLink, Maximize2, RotateCcw, Upload } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

type PlayerFrameProps = {
  embedUrl: string;
  gameTitle: string;
  isReady: boolean;
  romUrl: string;
  /** Qué pulsar para arrancar: en arcade hay que meter moneda primero. */
  startHint?: string;
};

const toolbarButton =
  "player-toolbar-btn flex size-11 items-center justify-center rounded-lg border border-[var(--line-strong)] text-[var(--muted)] transition-colors hover:border-[var(--glow)] hover:text-[var(--text)]";

export function PlayerFrame({
  embedUrl,
  gameTitle,
  isReady,
  romUrl,
  startHint = "Pulsa Enter para empezar",
}: PlayerFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameKey, setFrameKey] = useState(0);
  // Tras reiniciar, el foco se queda en el botón de la página y las flechas la
  // desplazaban. Al cargar el juego nuevo se devuelve el foco al iframe.
  const focusAfterReload = useRef(false);

  async function enterFullscreen() {
    try {
      const el = containerRef.current ?? iframeRef.current;
      if (el) {
        await el.requestFullscreen();
        // Try to lock to landscape on mobile
        try {
          await (screen.orientation as unknown as { lock: (o: string) => Promise<void> }).lock("landscape");
        } catch {
          // Orientation lock not supported — silently ignore
        }
      }
    } catch {
      // Fullscreen not supported or denied
    }
  }

  if (!isReady) {
    return (
      <section className="crt flex aspect-video min-h-[280px] flex-col items-center justify-center gap-4 p-6 text-center">
        <Upload aria-hidden className="size-9 text-[var(--glow)]" />
        <div className="relative z-10">
          <h2 className="font-marquee m-0 text-2xl">ROM pendiente</h2>
          <p className="mx-auto mt-2 mb-0 max-w-xl text-sm text-[var(--muted)]">
            Coloca el archivo en <span className="font-mono text-[var(--text)]">{romUrl}</span> y cambia el
            estado del juego a <span className="font-mono text-[var(--text)]">ready</span> en el catálogo.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className="overflow-hidden rounded-[14px] bg-black">
      <div className="flex items-center justify-between gap-3 bg-[var(--bg-deep)] px-1 pb-3 sm:px-0">
        <span className="truncate text-sm font-semibold text-[var(--muted)]">
          {startHint}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              focusAfterReload.current = true;
              setFrameKey((value) => value + 1);
            }}
            aria-label="Reiniciar el juego"
            title="Reiniciar el juego"
            className={toolbarButton}
          >
            <RotateCcw aria-hidden className="size-4" />
          </button>
          <Link
            href={embedUrl}
            target="_blank"
            aria-label="Abrir en una pestaña nueva"
            title="Abrir en una pestaña nueva"
            className={toolbarButton}
          >
            <ExternalLink aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            onClick={enterFullscreen}
            aria-label="Pantalla completa"
            title="Pantalla completa"
            className="player-toolbar-btn flex size-11 items-center justify-center rounded-lg bg-[var(--glow)] text-[var(--bg-deep)] transition hover:brightness-110"
          >
            <Maximize2 aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <iframe
        key={frameKey}
        ref={iframeRef}
        src={embedUrl}
        title={gameTitle}
        allow="autoplay; fullscreen; gamepad; screen-wake-lock"
        allowFullScreen
        onLoad={() => {
          if (!focusAfterReload.current) return;
          focusAfterReload.current = false;
          iframeRef.current?.focus({ preventScroll: true });
        }}
        className="player-iframe block aspect-video min-h-[280px] w-full rounded-[14px] border-0 bg-black md:min-h-[560px]"
      />
    </section>
  );
}
