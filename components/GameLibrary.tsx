"use client";

import { Play, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ControlPanel } from "@/components/ControlPanel";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { formatPlayers, type Game } from "@/lib/games";
import { getSystemStyle } from "@/lib/systems";

type GameLibraryProps = {
  games: Game[];
  dailyGame: Game;
  dailyDateLabel: string;
};

const ALL = "Todos";

/**
 * En teléfonos y tabletas el juego se abre directamente a pantalla completa
 * (/embed). Los portátiles táctiles (puntero fino + hover) van a /play.
 */
function openEmbedOnMobile(slug: string) {
  return (event: React.MouseEvent) => {
    const isMobile = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)",
    ).matches;
    if (isMobile) {
      event.preventDefault();
      window.location.href = `/embed/${slug}`;
    }
  };
}

export function GameLibrary({ games, dailyGame, dailyDateLabel }: GameLibraryProps) {
  const [query, setQuery] = useState("");
  const [system, setSystem] = useState(ALL);

  const systems = useMemo(
    () => Array.from(new Set(games.map((game) => game.system))),
    [games],
  );

  const filteredGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return games.filter((game) => {
      if (system !== ALL && game.system !== system) return false;
      if (normalizedQuery.length === 0) return true;
      return [game.title, game.system, game.description]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [games, query, system]);

  return (
    <div className="cabinet">
      <MarqueeHeader
        links={[
          { href: "#maquina", label: "Hoy" },
          { href: "#juegos", label: "Todos los juegos" },
        ]}
      />

      <main>
        <DailyMachine game={dailyGame} dateLabel={dailyDateLabel} />

        <section id="juegos" className="scroll-mt-4 bg-[var(--cabinet-deep)] pt-10 pb-16 sm:pt-16 sm:pb-22">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-6 sm:mb-9">
              <div className="w-full min-w-0 sm:w-auto">
                <h2 className="font-marquee m-0 text-[28px] leading-none text-[var(--marquee)] sm:text-[44px]">
                  Elige tu juego
                </h2>
                <label className="mt-5 flex h-12 w-full items-center gap-3 border-[3px] sm:w-[360px] border-[var(--bezel)] bg-[var(--cabinet)] px-4 focus-within:border-[var(--marquee)]">
                  <Search aria-hidden className="size-5 shrink-0 text-[var(--muted)]" />
                  <span className="sr-only">Buscar un juego</span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={`Busca entre ${games.length} juegos`}
                    className="w-full bg-transparent text-base text-[var(--cream)] outline-none placeholder:text-[var(--muted)]"
                  />
                </label>
              </div>

              {/* En móvil los filtros son una fila que se desliza en horizontal */}
              <div
                role="group"
                aria-label="Filtrar por sistema"
                className="-mx-4 flex w-[calc(100%+2rem)] gap-x-3 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:gap-x-4 sm:gap-y-3 sm:overflow-visible sm:p-0"
              >
                {[ALL, ...systems].map((name) => {
                  const selected = system === name;
                  const style = name === ALL ? { short: ALL, color: "#F7F1E2" } : getSystemStyle(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSystem(name)}
                      title={name}
                      className="flex min-w-14 shrink-0 cursor-pointer flex-col items-center gap-2 border-0 bg-transparent text-sm font-medium text-[var(--cream)]"
                    >
                      <span
                        aria-hidden
                        className="size-10 rounded-full transition-transform"
                        style={{
                          backgroundColor: style.color,
                          boxShadow: `inset 0 -5px 0 rgba(0,0,0,.3), 0 0 0 3px ${selected ? "var(--marquee)" : "transparent"}`,
                          transform: selected ? "translateY(2px)" : undefined,
                        }}
                      />
                      {style.short}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-7">
                {filteredGames.map((game) => (
                  <GameCard key={game.slug} game={game} />
                ))}
              </div>
            ) : (
              <p className="border-[3px] border-[var(--bezel)] p-6 text-center text-[var(--muted)]">
                Ningún juego coincide con esa búsqueda. Prueba con otro nombre o elige &quot;Todos&quot;.
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="px-6 py-7 text-center text-[15px] text-[var(--muted)]">
        {games.length} juegos de {systems.length} sistemas. Usa solo ROMs que tengas derecho a usar.
      </footer>
    </div>
  );
}

function DailyMachine({ game, dateLabel }: { game: Game; dateLabel: string }) {
  return (
    <section id="maquina" className="mx-auto max-w-[1240px] scroll-mt-4 px-4 pt-8 pb-12 sm:px-8 sm:pt-16 sm:pb-18">
      <div className="flex flex-wrap items-center gap-7 sm:gap-10 lg:gap-12">
        <div className="w-full min-w-0 flex-[1_1_520px] rounded-[18px] bg-[var(--cabinet-deep)] p-3 shadow-[inset_0_0_0_4px_var(--bezel)] sm:p-7">
          <div className="crt flex aspect-[4/3] items-center justify-center">
            <div className="relative h-full aspect-[3/4]">
              <Image
                src={game.coverUrl}
                alt={`Carátula de ${game.title}`}
                fill
                priority
                sizes="(max-width: 768px) 70vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-[1_1_360px]">
          <p className="m-0 mb-3 text-base font-medium text-[var(--marquee)] sm:mb-3.5 sm:text-xl">
            Hoy en la máquina, {dateLabel.toLowerCase()}
          </p>
          <h1 className="font-marquee m-0 text-[clamp(2.25rem,9vw,4.75rem)] leading-[0.95] text-[var(--cream)]">
            {game.title}
          </h1>
          <p className="mt-4 mb-0 text-base sm:mt-5 sm:text-lg">
            {game.system} de {game.year}, para {formatPlayers(game.players)}
          </p>
          <p className="mt-3 mb-0 max-w-[30em] text-base leading-relaxed text-[var(--muted)] sm:mt-3.5 sm:text-lg">
            {game.description}
          </p>
          <Link
            href={`/play/${game.slug}`}
            onClick={openEmbedOnMobile(game.slug)}
            className="font-marquee mt-7 flex w-full items-center justify-center gap-3.5 rounded-full bg-[var(--molding)] px-7 py-4 text-xl text-[var(--cream)] shadow-[0_7px_0_var(--molding-deep)] transition-transform hover:translate-y-0.5 hover:shadow-[0_5px_0_var(--molding-deep)] sm:mt-8 sm:inline-flex sm:w-auto sm:py-5 sm:text-2xl"
          >
            <Play aria-hidden className="size-5 fill-current" />
            Jugar ahora
          </Link>
          <p className="mt-5 mb-0 text-sm text-[var(--muted)] sm:mt-6 sm:text-[15px]">
            A medianoche entra otro juego en la máquina.
          </p>
        </div>
      </div>

      <div className="keyboard-only mt-10">
        <ControlPanel id="controles" />
      </div>
    </section>
  );
}

function GameCard({ game }: { game: Game }) {
  const { color } = getSystemStyle(game.system);
  const isReady = game.status === "ready";

  return (
    <Link href={`/play/${game.slug}`} onClick={openEmbedOnMobile(game.slug)} className="game-card">
      <div
        className="font-marquee flex min-h-[42px] items-center px-2.5 py-2.5 text-[13px] leading-tight text-[var(--cabinet-deep)] sm:min-h-[46px] sm:px-3.5 sm:py-3 sm:text-[17px]"
        style={{ backgroundColor: color }}
      >
        {game.title}
      </div>
      <div className="relative aspect-[3/4] bg-black">
        <Image
          src={game.coverUrl}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1240px) 33vw, 280px"
          className="object-cover"
        />
      </div>
      <div className="px-2.5 py-2.5 text-[13px] leading-snug text-[var(--muted)] sm:px-3.5 sm:py-3 sm:text-[15px]">
        {isReady ? `${game.system}, ${game.year}, ${formatPlayers(game.players)}` : "ROM pendiente"}
      </div>
    </Link>
  );
}
