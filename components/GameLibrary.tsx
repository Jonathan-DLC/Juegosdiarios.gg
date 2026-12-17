"use client";

import { Gamepad2, Play, Search, Star, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Game } from "@/lib/games";

type GameLibraryProps = {
  games: Game[];
};

const SYSTEM_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  NES: { bg: "#E32636", border: "#B01E2C", text: "#FFF" },
  SNES: { bg: "#9D4EDD", border: "#7B2CBF", text: "#FFF" },
  "Game Boy Advance": { bg: "#2E7EFF", border: "#1A5FDD", text: "#FFF" },
  Genesis: { bg: "#00BBF9", border: "#0090C1", text: "#FFF" },
  Arcade: { bg: "#FFD60A", border: "#FFC300", text: "#0A0E27" },
  PlayStation: { bg: "#5A6B8C", border: "#3F4D69", text: "#FFF" },
  "Nintendo 64": { bg: "#1F9D55", border: "#167A41", text: "#FFF" },
  "Nintendo DS": { bg: "#FF7A1A", border: "#D35F0A", text: "#0A0E27" },
  default: { bg: "#FF2E63", border: "#C73866", text: "#FFF" },
};

export function GameLibrary({ games }: GameLibraryProps) {
  const [query, setQuery] = useState("");

  const systems = useMemo(
    () => Array.from(new Set(games.map((game) => game.system))),
    [games],
  );

  const filteredGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return games.filter((game) => {
      if (normalizedQuery.length === 0) return true;
      return [game.title, game.system, game.description]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [games, query]);

  const gamesBySystem = useMemo(() => {
    return systems.reduce(
      (acc, system) => {
        acc[system] = filteredGames.filter((game) => game.system === system);
        return acc;
      },
      {} as Record<string, Game[]>,
    );
  }, [systems, filteredGames]);

  const totalGames = games.length;
  const readyGames = games.filter((g) => g.status === "ready").length;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <header className="border-b-4 border-[var(--purple)] bg-[var(--surface)] shadow-[0_8px_0_rgba(123,44,191,0.4)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="flex size-10 sm:size-16 shrink-0 items-center justify-center border-4 border-[var(--cyan)] bg-[var(--bg-darker)] shadow-[4px_4px_0_var(--cyan-deep)] transition-transform duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_var(--cyan-deep)]">
                <Gamepad2 className="size-5 sm:size-8 text-[var(--cyan)]" />
              </div>
              <div className="min-w-0">
                <h1 className="pixel-font text-xl sm:text-3xl lg:text-4xl leading-none text-[var(--cyan)] truncate">
                  Juegosdiarios.gg
                </h1>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  Juega juegos retro gratis en tu navegador
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <StatBadge
                icon={<Gamepad2 className="size-4" />}
                label="Juegos"
                value={totalGames}
                color="var(--blue-electric)"
              />
              <StatBadge
                icon={<Trophy className="size-4" />}
                label="Listos"
                value={readyGames}
                color="var(--cyan)"
              />
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-6">
            <label className="relative block">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar juegos por título, sistema o descripción..."
                className="h-14 w-full border-3 border-[var(--purple)] bg-[var(--bg-darker)] pl-12 pr-4 text-[var(--text-primary)] outline-none transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--magenta)] focus:shadow-[0_0_0_3px_rgba(255,46,99,0.2)]"
              />
            </label>
          </div>
        </div>
      </header>

      {/* Game Categories */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {systems.map((system) => {
          const systemGames = gamesBySystem[system];
          if (systemGames.length === 0) return null;

          return (
            <SystemSection key={system} system={system} games={systemGames} />
          );
        })}

        {filteredGames.length === 0 && (
          <div className="border-l-4 border-[var(--yellow)] bg-[var(--surface)] p-6 text-center">
            <p className="text-[var(--text-secondary)]">
              No se encontraron juegos. Intenta con otra búsqueda.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function StatBadge({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className="flex items-center gap-2 border-3 bg-[var(--bg-darker)] px-4 py-2"
      style={{ borderColor: color }}
    >
      <div style={{ color }}>{icon}</div>
      <div>
        <div className="text-xs text-[var(--text-muted)]">{label}</div>
        <div className="pixel-font text-lg leading-none" style={{ color }}>
          {value}
        </div>
      </div>
    </div>
  );
}

function SystemSection({ system, games }: { system: string; games: Game[] }) {
  const colors = SYSTEM_COLORS[system] || SYSTEM_COLORS.default;

  return (
    <section className="mb-12 animate-fade-in overflow-hidden">
      {/* System Header - Cartridge Style */}
      <div
        className="mb-6 inline-flex items-center gap-2 sm:gap-3 border-4 px-4 sm:px-6 py-2 sm:py-3 shadow-[6px_6px_0_rgba(0,0,0,0.3)] transition-transform duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
        style={{
          backgroundColor: colors.bg,
          borderColor: colors.border,
          color: colors.text,
        }}
      >
        <Gamepad2 className="size-5 sm:size-6" />
        <h2 className="pixel-font text-xl sm:text-2xl leading-none">{system}</h2>
        <span className="ml-1 sm:ml-2 rounded-full bg-black/30 px-2 sm:px-3 py-1 text-xs sm:text-sm font-bold">
          {games.length}
        </span>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {games.map((game, index) => (
          <GameCard key={game.slug} game={game} index={index} />
        ))}
      </div>
    </section>
  );
}

function GameCard({ game, index }: { game: Game; index: number }) {
  const isReady = game.status === "ready";

  const handleMobileClick = (e: React.MouseEvent) => {
    // Phones and tablets go straight to the fullscreen embed. Touchscreen
    // laptops (fine pointer + hover) keep the normal /play page.
    const isMobile = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)",
    ).matches;
    if (isMobile) {
      e.preventDefault();
      window.location.href = `/embed/${game.slug}`;
    }
  };

  return (
    <article
      className="group relative overflow-hidden border-4 border-[var(--surface-elevated)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--cyan)] hover:shadow-[0_8px_0_var(--cyan-deep),0_8px_20px_rgba(0,245,212,0.3)]"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Cover Image */}
      <Link href={`/play/${game.slug}`} onClick={handleMobileClick} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-darker)]">
          <Image
            src={game.coverUrl}
            alt={game.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="scanline absolute inset-0" />
          
          {/* Favorite Badge */}
          {game.favorite && (
            <div className="absolute right-2 top-2 flex size-8 items-center justify-center border-2 border-[var(--yellow)] bg-[var(--bg-darker)] shadow-[2px_2px_0_var(--yellow-deep)]">
              <Star className="size-4 fill-[var(--yellow)] text-[var(--yellow)]" />
            </div>
          )}
        </div>

        {/* Game Info */}
        <div className="p-4">
          <h3 className="pixel-font text-lg leading-tight text-[var(--text-primary)] line-clamp-2">
            {game.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
            {game.description}
          </p>

          {/* Play Button */}
          <div className="mt-4">
            {isReady ? (
              <div className="flex h-11 items-center justify-center gap-2 border-3 border-[var(--cyan)] bg-[var(--cyan)] font-bold text-[var(--bg-darker)] shadow-[4px_4px_0_var(--cyan-deep)] transition-all duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_var(--cyan-deep)]">
                <Play className="size-4 fill-current" />
                <span className="pixel-font text-sm">JUGAR</span>
              </div>
            ) : (
              <div className="flex h-11 items-center justify-center gap-2 border-3 border-[var(--yellow)] bg-[var(--bg-darker)] font-bold text-[var(--yellow)] transition-all duration-200 hover:bg-[var(--yellow)] hover:text-[var(--bg-darker)]">
                <Play className="size-4" />
                <span className="pixel-font text-sm">PREPARAR</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
