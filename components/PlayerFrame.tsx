"use client";

import { ExternalLink, Maximize2, RotateCcw, Upload } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

type PlayerFrameProps = {
  embedUrl: string;
  gameTitle: string;
  isReady: boolean;
  romUrl: string;
};

export function PlayerFrame({
  embedUrl,
  gameTitle,
  isReady,
  romUrl,
}: PlayerFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameKey, setFrameKey] = useState(0);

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
      <section className="border border-[var(--surface-elevated)] bg-[var(--surface)]">
        <div className="flex aspect-video min-h-[280px] flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="flex size-14 items-center justify-center border border-[var(--surface-elevated)] bg-[var(--bg-darker)]">
            <Upload aria-hidden className="size-7 text-[var(--magenta)]" />
          </div>
          <div>
            <h2 className="pixel-font text-2xl">ROM pendiente</h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Coloca tu archivo en <span className="font-mono text-[var(--text-primary)]">{romUrl}</span> y cambia el
              estado del juego a <span className="font-mono text-[var(--text-primary)]">ready</span> en el catalogo.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden border border-[var(--surface-elevated)] bg-black" ref={containerRef}>
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--surface-elevated)] bg-[var(--surface)] px-3 py-2">
        <span className="truncate text-sm font-bold">{gameTitle}</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFrameKey((value) => value + 1)}
            aria-label="Recargar"
            title="Recargar"
            className="player-toolbar-btn flex size-10 min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--surface-elevated)] text-[var(--text-secondary)] transition hover:border-[var(--cyan)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw aria-hidden className="size-4" />
          </button>
          <Link
            href={embedUrl}
            target="_blank"
            aria-label="Abrir"
            title="Abrir"
            className="player-toolbar-btn flex size-10 min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--surface-elevated)] text-[var(--text-secondary)] transition hover:border-[var(--cyan)] hover:text-[var(--text-primary)]"
          >
            <ExternalLink aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            onClick={enterFullscreen}
            aria-label="Pantalla completa"
            title="Pantalla completa"
            className="player-toolbar-btn flex size-10 min-h-[44px] min-w-[44px] items-center justify-center bg-[var(--cyan)] text-[var(--bg-darker)] transition hover:brightness-110"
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
        allow="autoplay; fullscreen; gamepad"
        allowFullScreen
        className="player-iframe aspect-video min-h-[280px] w-full border-0 bg-black md:min-h-[560px]"
      />
    </section>
  );
}
