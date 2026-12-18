import Image from "next/image";
import type { Game } from "@/lib/games";

type GameMarqueeProps = {
  game: Game;
  /** Línea pequeña sobre el título: la fecha en la portada, los datos en /play. */
  context: string;
  compact?: boolean;
};

/**
 * La marquesina toma el color de la carátula del juego: la imagen difuminada
 * hace de cartel retroiluminado, así la web cambia de tono cada día.
 */
export function GameMarquee({ game, context, compact = false }: GameMarqueeProps) {
  return (
    <section
      aria-labelledby="marquesina-titulo"
      className="relative overflow-hidden border-b-[10px] border-[var(--bg-deep)] bg-[var(--bg-deep)]"
    >
      <Image
        src={game.coverUrl}
        alt=""
        fill
        priority
        quality={40}
        sizes="100vw"
        className="scale-125 object-cover blur-[38px] brightness-[.62]"
      />
      {/* Luz desde arriba, como el tubo de una marquesina, y sombra a los lados para leer el texto */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,236,200,.2)_0%,rgba(255,236,200,0)_40%),linear-gradient(90deg,rgba(13,18,34,.85)_0%,rgba(13,18,34,.3)_60%,rgba(13,18,34,.6)_100%)]"
      />

      <div
        className={`relative mx-auto flex max-w-[1240px] items-center gap-8 px-4 sm:px-8 lg:gap-14 ${
          compact ? "py-8 sm:py-10" : "py-10 sm:py-14"
        }`}
      >
        <div className="min-w-0 flex-1">
          <p className="m-0 mb-3 text-base font-medium text-[var(--glow-light)] sm:mb-3.5 sm:text-[17px]">
            {context}
          </p>
          <h1
            id="marquesina-titulo"
            className={`font-marquee m-0 max-w-[14em] leading-[0.98] text-balance text-[var(--title)] [text-shadow:0_0_28px_rgba(255,226,170,.3)] ${
              compact ? "text-[clamp(2rem,6vw,3.5rem)]" : "text-[clamp(2.25rem,7vw,4rem)]"
            }`}
          >
            {game.title}
          </h1>
        </div>

        <div
          className={`relative hidden aspect-[3/4] shrink-0 rotate-2 overflow-hidden rounded-md shadow-[0_24px_50px_-12px_rgba(0,0,0,.7)] md:block ${
            compact ? "w-[130px]" : "w-[180px] lg:w-[200px]"
          }`}
        >
          <Image src={game.coverUrl} alt="" fill sizes="200px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
