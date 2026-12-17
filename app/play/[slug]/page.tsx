import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ControlPanel } from "@/components/ControlPanel";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { PlayerFrame } from "@/components/PlayerFrame";
import { formatPlayers, games, getGame } from "@/lib/games";
import { getSystemStyle } from "@/lib/systems";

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
  const { color } = getSystemStyle(game.system);

  return (
    <div className="cabinet">
      <MarqueeHeader links={[{ href: "/#juegos", label: "Todos los juegos" }]} />

      <main className="mx-auto flex max-w-[1240px] flex-col gap-8 px-3 pt-8 pb-16 sm:px-8 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-0">
          <div className="min-w-0">
            <span
              className="font-marquee inline-block px-3 py-1.5 text-sm text-[var(--cabinet-deep)]"
              style={{ backgroundColor: color }}
            >
              {game.system}
            </span>
            <h1 className="font-marquee mt-3 mb-0 text-4xl leading-[0.95] sm:text-6xl">{game.title}</h1>
            <p className="mt-3 mb-0 text-lg text-[var(--muted)]">
              {game.year}, para {formatPlayers(game.players)}
            </p>
          </div>
        </div>

        <div>
          <div className="rounded-t-[18px] bg-[var(--cabinet-deep)] p-2 shadow-[inset_0_0_0_4px_var(--bezel)] sm:p-5">
            <PlayerFrame
              embedUrl={`/embed/${game.slug}`}
              gameTitle={game.title}
              isReady={isReady}
              romUrl={game.romUrl}
            />
          </div>
          <ControlPanel />
        </div>

        <article className="border-t-[6px] border-[var(--marquee)] bg-[var(--cabinet-deep)] p-5 sm:p-6">
          <h2 className="font-marquee m-0 text-2xl text-[var(--marquee)]">Sobre el juego</h2>
          <p className="mt-3 mb-0 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {game.description}
          </p>
        </article>
      </main>
    </div>
  );
}
