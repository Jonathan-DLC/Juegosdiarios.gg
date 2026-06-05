import { GameLibrary } from "@/components/GameLibrary";
import { games } from "@/lib/games";

export default function Home() {
  return <GameLibrary games={games} />;
}
