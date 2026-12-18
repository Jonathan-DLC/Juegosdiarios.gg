import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ControlPanel } from "@/components/ControlPanel";
import { GameMarquee } from "@/components/GameMarquee";
import { PlayerFrame } from "@/components/PlayerFrame";
import { SearchBox } from "@/components/SearchBox";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getGameControls } from "@/lib/controls";
import { formatPlayers, games, getGame } from "@/lib/games";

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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);

  return {
    title: game ? game.title : "Juego",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function PlayPage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGame(slug);

  if (!game) {
    notFound();
  }

  const isReady = game.status === "ready";
  const controls = getGameControls(game.slug);

  return (
    <>
      <SiteHeader
        links={[
          { href: "/#hoy", label: "Hoy" },
          { href: "/#sala", label: "La sala" },
        ]}
        search={
          <form action="/" role="search">
            <SearchBox name="q" />
          </form>
        }
      />

      <GameMarquee
        game={game}
        context={`${game.system}, ${game.year}, para ${formatPlayers(game.players)}`}
        compact
      />

      <main className="mx-auto flex max-w-[1240px] flex-col gap-10 px-3 pt-6 pb-20 sm:px-8 sm:pt-10">
        <div className="rounded-[18px] bg-[var(--bg-deep)] p-2 ring-1 ring-[var(--line)] ring-inset sm:p-5">
          <PlayerFrame
            embedUrl={`/embed/${game.slug}`}
            gameTitle={game.title}
            isReady={isReady}
            romUrl={game.romUrl}
            startHint={controls.note?.startsWith("Pulsa V") ? "Pulsa V para la moneda y Enter para empezar" : "Pulsa Enter para empezar"}
          />
        </div>

        <div className="flex flex-wrap items-start gap-8 px-1 sm:px-0 lg:gap-10">
          <article className="min-w-0 flex-[1_1_360px]">
            <h2 className="font-marquee m-0 text-2xl text-[var(--title)]">Sobre el juego</h2>
            <p className="mt-3 mb-0 max-w-[34em] text-[17px] leading-relaxed text-[var(--text-soft)] sm:text-lg">
              {game.description}
            </p>
          </article>
          <div className="keyboard-only min-w-0 flex-[1_1_560px]">
            <ControlPanel controls={controls} />
          </div>
        </div>
      </main>

      <SiteFooter gameCount={games.length} />
    </>
  );
}
