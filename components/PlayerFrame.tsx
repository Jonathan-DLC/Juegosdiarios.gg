"use client";

import { ExternalLink, Maximize2, RotateCcw, Smartphone, Upload } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type PlayerFrameProps = {
  embedUrl: string;
  gameTitle: string;
  isReady: boolean;
  romUrl: string;
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          "ontouchstart" in window ||
          navigator.maxTouchPoints > 0
      );
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export function PlayerFrame({
  embedUrl,
  gameTitle,
  isReady,
  romUrl,
}: PlayerFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameKey, setFrameKey] = useState(0);
  const isMobile = useIsMobile();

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

  function openDirectly() {
    window.location.href = embedUrl;
  }

  if (!isReady) {
    return (
      <section className="arcade-frame border border-[color:var(--line)] bg-[color:var(--surface)]">
        <div className="flex aspect-video min-h-[280px] flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="flex size-14 items-center justify-center border border-[color:var(--line)] bg-[#0c0e10]">
            <Upload aria-hidden className="size-7 text-[color:var(--accent-strong)]" />
          </div>
          <div>
            <h2 className="display-font text-2xl font-black">ROM pendiente</h2>
            <p className="mt-2 max-w-xl text-sm text-[color:var(--muted)]">
              Coloca tu archivo en <span className="font-mono text-[color:var(--foreground)]">{romUrl}</span> y cambia el
              estado del juego a <span className="font-mono text-[color:var(--foreground)]">ready</span> en el catalogo.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="arcade-frame overflow-hidden border border-[color:var(--line)] bg-black" ref={containerRef}>
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-2">
        <span className="truncate text-sm font-bold">{gameTitle}</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFrameKey((value) => value + 1)}
            aria-label="Recargar"
            title="Recargar"
            className="player-toolbar-btn flex size-10 min-h-[44px] min-w-[44px] items-center justify-center border border-[color:var(--line)] text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--foreground)]"
          >
            <RotateCcw aria-hidden className="size-4" />
          </button>
          <Link
            href={embedUrl}
            target="_blank"
            aria-label="Abrir"
            title="Abrir"
            className="player-toolbar-btn flex size-10 min-h-[44px] min-w-[44px] items-center justify-center border border-[color:var(--line)] text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--foreground)]"
          >
            <ExternalLink aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            onClick={enterFullscreen}
            aria-label="Pantalla completa"
            title="Pantalla completa"
            className="player-toolbar-btn flex size-10 min-h-[44px] min-w-[44px] items-center justify-center bg-[color:var(--accent)] text-[#06110f] transition hover:brightness-110"
          >
            <Maximize2 aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      {/* Mobile fullscreen prompt — shown only on mobile before playing */}
      {isMobile && (
        <div className="mobile-play-prompt">
          <button
            type="button"
            onClick={openDirectly}
            className="mobile-play-btn"
          >
            <Smartphone aria-hidden className="size-5" />
            <span>Abrir a pantalla completa</span>
          </button>
          <p className="mobile-play-hint">
            Para la mejor experiencia en móvil, gira tu teléfono a horizontal 📱↪️
          </p>
        </div>
      )}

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
