import { ArrowLeft, Gamepad2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayerFrame } from "@/components/PlayerFrame";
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

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
        <div>
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 border border-[color:var(--line)] px-3 text-sm text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--foreground)]"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Biblioteca
          </Link>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex size-12 items-center justify-center border border-[color:var(--line)] bg-[color:var(--surface)]">
              <Gamepad2 aria-hidden className="size-6 text-[color:var(--accent)]" />
            </div>
            <div>
              <h1 className="display-font text-4xl font-black leading-none">{game.title}</h1>
              <p className="mt-1 text-sm text-[color:var(--muted)]">{game.system}</p>
            </div>
          </div>
        </div>

        <PlayerFrame
          embedUrl={`/embed/${game.slug}`}
          gameTitle={game.title}
          isReady={isReady}
          romUrl={game.romUrl}
        />

        <article className="border-l-4 border-[color:var(--accent-strong)] bg-[rgba(22,24,20,0.9)] p-4">
          <h2 className="display-font text-2xl font-black">Acerca del juego</h2>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            {game.description}
          </p>
        </article>
      </div>
    </main>
  );
}
