import { ArrowLeft, Gamepad2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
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

  // Auto-redirect mobile users to fullscreen embed for better performance
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

  if (isMobile) {
    redirect(`/embed/${game.slug}`);
  }

  const isReady = game.status === "ready";

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-3 py-3 sm:gap-5 sm:px-6 sm:py-5 lg:px-8">
        {/* Compact header — collapses further on mobile */}
        <div className="play-header">
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-2 border border-[color:var(--line)] px-3 text-xs text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--foreground)] sm:h-10 sm:text-sm"
          >
            <ArrowLeft aria-hidden className="size-3 sm:size-4" />
            <span className="hidden sm:inline">Biblioteca</span>
            <span className="sm:hidden">Atrás</span>
          </Link>

          <div className="mt-2 flex items-center gap-3 sm:mt-4">
            <div className="hidden sm:flex size-12 items-center justify-center border border-[color:var(--line)] bg-[color:var(--surface)]">
              <Gamepad2 aria-hidden className="size-6 text-[color:var(--accent)]" />
            </div>
            <div className="min-w-0">
              <h1 className="display-font text-2xl font-black leading-none sm:text-4xl truncate">
                {game.title}
              </h1>
              <p className="mt-1 text-xs text-[color:var(--muted)] sm:text-sm">
                {game.system} · {game.year} · {game.players} jugador{game.players !== "1" ? "es" : ""}
              </p>
            </div>
          </div>
        </div>

        <PlayerFrame
          embedUrl={`/embed/${game.slug}`}
          gameTitle={game.title}
          isReady={isReady}
          romUrl={game.romUrl}
        />

        <article className="border-l-4 border-[color:var(--accent-strong)] bg-[rgba(22,24,20,0.9)] p-3 sm:p-4">
          <h2 className="display-font text-xl font-black sm:text-2xl">Acerca del juego</h2>
          <p className="mt-2 text-xs leading-5 text-[color:var(--muted)] sm:text-sm sm:leading-6">
            {game.description}
          </p>
        </article>
      </div>
    </main>
  );
}
