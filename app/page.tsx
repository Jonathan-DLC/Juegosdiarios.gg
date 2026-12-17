import { GameLibrary } from "@/components/GameLibrary";
import { getDailyGame } from "@/lib/daily";
import { games } from "@/lib/games";

// La portada se regenera cada 5 minutos para que el juego del día cambie
// poco después de medianoche sin necesidad de volver a desplegar.
export const revalidate = 300;

export default function Home() {
  const { game, dateLabel } = getDailyGame(games);
  return <GameLibrary games={games} dailyGame={game} dailyDateLabel={dateLabel} />;
}
