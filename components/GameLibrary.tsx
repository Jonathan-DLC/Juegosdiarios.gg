"use client";

import { ChevronDown, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ControlPanel, KeyHints } from "@/components/ControlPanel";
import { GameMarquee } from "@/components/GameMarquee";
import { SearchBox } from "@/components/SearchBox";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getGameControls } from "@/lib/controls";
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

/** Lleva a la sala si todavía no está a la vista, para que se vean los resultados. */
function revealSala() {
  const sala = document.getElementById("sala");
  if (!sala || sala.getBoundingClientRect().top < window.innerHeight * 0.6) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  sala.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

export function GameLibrary({ games, dailyGame, dailyDateLabel }: GameLibraryProps) {
  const [query, setQuery] = useState("");
  const [system, setSystem] = useState(ALL);

  // El buscador de /play envía ?q= a la portada.
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (!initial) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- valor inicial leído de la URL
    setQuery(initial);
    // Sin animación: se llega desde otra página, ya buscando.
    const timer = window.setTimeout(() => document.getElementById("sala")?.scrollIntoView({ block: "start" }), 60);
    return () => window.clearTimeout(timer);
  }, []);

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

  function handleQuery(value: string) {
    if (query.length === 0 && value.length > 0) revealSala();
    setQuery(value);
  }

  const isFiltering = query.trim().length > 0 || system !== ALL;

  return (
    <>
      <SiteHeader
        links={[
          { href: "#hoy", label: "Hoy" },
          { href: "#sala", label: "La sala" },
        ]}
        search={<SearchBox value={query} onChange={handleQuery} />}
      />

      <main>
        <GameMarquee game={dailyGame} context={`Hoy en la máquina, ${dailyDateLabel.toLowerCase()}`} />
        <DailyMachine game={dailyGame} />

        <section
          id="sala"
          aria-labelledby="sala-titulo"
          className="mx-auto max-w-[1240px] scroll-mt-4 px-4 pt-16 pb-20 lg:scroll-mt-24 sm:px-8 sm:pt-20 sm:pb-24"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 id="sala-titulo" className="font-marquee m-0 text-[32px] leading-none text-[var(--title)] sm:text-[40px]">
                La sala
              </h2>
              <p aria-live="polite" className="mt-2.5 mb-0 text-base text-[var(--muted)]">
                {isFiltering
                  ? `${filteredGames.length} de ${games.length} máquinas`
                  : `${games.length} máquinas encendidas. Elige una o juega la de hoy.`}
              </p>
            </div>

            {/* En móvil los filtros son una fila que se desliza en horizontal */}
            <div
              role="group"
              aria-label="Filtrar por sistema"
              className="-mx-4 flex w-[calc(100%+2rem)] gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:overflow-visible sm:p-0"
            >
              {[ALL, ...systems].map((name) => {
                const selected = system === name;
                const style = name === ALL ? { short: ALL, color: "var(--text)" } : getSystemStyle(name);
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSystem(name)}
                    title={name}
                    className={`flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm font-medium text-[var(--text)] transition-colors ${
                      selected
                        ? "border-[#4f5c88] bg-[#2e3858]"
                        : "border-[#2e3858] bg-transparent hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span aria-hidden className="size-[9px] rounded-full" style={{ backgroundColor: style.color }} />
                    {style.short}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:gap-x-7 sm:gap-y-10">
              {filteredGames.map((game) => (
                <Machine key={game.slug} game={game} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--line-strong)] px-6 py-12 text-center">
              <p className="m-0 text-lg font-semibold">Ninguna máquina coincide.</p>
              <p className="mt-1.5 mb-5 text-[var(--muted)]">Prueba con otro nombre o mira todos los sistemas.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSystem(ALL);
                }}
                className="min-h-11 cursor-pointer rounded-full border border-[var(--line-strong)] bg-transparent px-5 font-medium text-[var(--text)] hover:bg-[var(--surface)]"
              >
                Ver toda la sala
              </button>
            </div>
          )}
        </section>
      </main>

      <SiteFooter gameCount={games.length} />
    </>
  );
}

function DailyMachine({ game }: { game: Game }) {
  const [showControls, setShowControls] = useState(false);
  const players = formatPlayers(game.players).replace(/ jugador(es)?$/, "");
  const controls = getGameControls(game.slug);

  return (
    <section id="hoy" aria-label="Juego de hoy" className="mx-auto max-w-[1240px] scroll-mt-4 px-4 pt-8 lg:scroll-mt-24 sm:px-8 sm:pt-12">
      <div className="flex flex-wrap items-stretch gap-8 lg:gap-10">
        <div className="w-full min-w-0 flex-[1_1_560px] rounded-[18px] bg-[var(--bg-deep)] p-3 ring-1 ring-[var(--line)] ring-inset sm:p-5">
          <Link
            href={`/play/${game.slug}`}
            onClick={openEmbedOnMobile(game.slug)}
            className="crt group flex aspect-[4/3] items-center justify-center"
          >
            <Image src={game.coverUrl} alt="" fill sizes="50vw" quality={40} className="scale-110 object-cover blur-xl brightness-[.4]" />
            <span className="relative h-[78%] aspect-[3/4] overflow-hidden rounded-[4px]">
              <Image
                src={game.coverUrl}
                alt={`Carátula de ${game.title}`}
                fill
                sizes="(max-width: 768px) 60vw, 360px"
                className="object-cover"
              />
            </span>
            <span className="absolute bottom-[6%] z-10 inline-flex items-center gap-2.5 rounded-full bg-[rgba(13,18,34,.8)] px-5 py-3 text-[15px] font-medium text-[var(--text)] transition-colors group-hover:bg-[var(--cta)]">
              <Play aria-hidden className="size-3.5 fill-current" />
              Pulsa para encender la máquina
            </span>
          </Link>
        </div>

        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
          <dl className="m-0 grid grid-cols-3 rounded-xl border border-[var(--line)]">
            <Fact term="Sistema" value={game.system} />
            <Fact term="Año" value={game.year} />
            <Fact term="Jugadores" value={players} last />
          </dl>

          <p className="m-0 max-w-[34em] text-[17px] leading-relaxed text-[var(--text-soft)] sm:text-lg">
            {game.description}
          </p>

          <Link
            href={`/play/${game.slug}`}
            onClick={openEmbedOnMobile(game.slug)}
            className="font-marquee flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--cta)] px-7 py-4 text-[19px] text-[var(--title)] shadow-[0_5px_0_var(--cta-deep)] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_var(--cta-deep)] sm:w-auto sm:self-start"
          >
            <Play aria-hidden className="size-4 fill-current" />
            Jugar ahora
          </Link>

          <div className="keyboard-only mt-auto rounded-xl bg-[var(--surface)] px-4 py-4">
            <KeyHints controls={controls} />
            <button
              type="button"
              aria-expanded={showControls}
              aria-controls="controles"
              onClick={() => setShowControls((value) => !value)}
              className="mt-3 flex min-h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-sm font-medium text-[var(--glow)] hover:text-[var(--glow-light)]"
            >
              {showControls ? "Ocultar los controles" : "Ver todos los controles"}
              <ChevronDown aria-hidden className={`size-4 transition-transform ${showControls ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div id="controles" hidden={!showControls} className="keyboard-only mt-8">
        <ControlPanel controls={controls} />
      </div>
    </section>
  );
}

function Fact({ term, value, last = false }: { term: string; value: string; last?: boolean }) {
  return (
    <div className={`min-w-0 px-4 py-3.5 ${last ? "" : "border-r border-[var(--line)]"}`}>
      <dt className="text-[13px] text-[var(--muted)]">{term}</dt>
      <dd className="m-0 mt-1 text-base font-semibold sm:text-[17px]">{value}</dd>
    </div>
  );
}

function Machine({ game }: { game: Game }) {
  const { color } = getSystemStyle(game.system);
  const isReady = game.status === "ready";

  return (
    <Link href={`/play/${game.slug}`} onClick={openEmbedOnMobile(game.slug)} className="machine">
      {/* La luz de la máquina, del color de su sistema */}
      <span
        aria-hidden
        className="machine-light mx-2.5 block h-1.5 rounded-t-md"
        style={{ "--light": color } as React.CSSProperties}
      />
      <span className="relative block aspect-[3/4] overflow-hidden rounded-md bg-black">
        <Image
          src={game.coverUrl}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1240px) 25vw, 240px"
          className="object-cover"
        />
      </span>
      <span className="mt-3.5 block text-[15px] leading-snug font-semibold sm:text-base">{game.title}</span>
      <span className="mt-1 block text-[13px] text-[var(--muted)] sm:text-sm">
        {isReady ? `${game.system}, ${game.year}` : "ROM pendiente"}
      </span>
    </Link>
  );
}
