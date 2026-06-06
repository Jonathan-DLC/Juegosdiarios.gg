export type EmulatorCore =
  | "nes"
  | "snes"
  | "gb"
  | "gba"
  | "n64"
  | "nds"
  | "segaMD"
  | "segaMS"
  | "segaGG"
  | "psx"
  | "psp"
  | "arcade"
  | "mame2003"
  | "atari2600";

export type GameStatus = "ready" | "missing-rom";

export type Game = {
  slug: string;
  title: string;
  system: string;
  core: EmulatorCore;
  romUrl: string;
  coverUrl: string;
  description: string;
  year: string;
  players: string;
  status: GameStatus;
  favorite?: boolean;
  biosUrl?: string;
  threads?: boolean;
};

export const games: Game[] = [
  {
    slug: "contra",
    title: "Contra",
    system: "NES",
    core: "nes",
    romUrl: "/roms/nes/Contra%20%28USA%29.nes",
    coverUrl: "/covers/nes/Contra.jpg",
    description:
      "Accion run and gun para uno o dos jugadores. Avanza por bases enemigas, selvas y fortalezas alienigenas con disparos rapidos y reflejos precisos.",
    year: "1988",
    players: "1-2",
    status: "ready",
    favorite: true,
  },
  {
    slug: "donkey-kong-country-3",
    title: "Donkey Kong Country 3",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Donkey-Kong-Country-3.sfc",
    coverUrl: "/covers/snes/Donkey-Kong-Country-3-Dixie-Kongs.jpg",
    description:
      "Aventura de plataformas con Dixie y Kiddy Kong. Explora las Islas del Norte, recolecta bananas y barrilones mientras enfrentas al ejército Kremling de KAOS.",
    year: "1996",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "dragon-ball-advanced-adventure",
    title: "Dragon Ball Advanced Adventure",
    system: "Game Boy Advance",
    core: "gba",
    romUrl: "/roms/gba/Dragon-Ball-Advanced-Adventure.gba",
    coverUrl: "/covers/gba/Dragon-Ball-Advanced-Adventure.jpg",
    description:
      "Aventura de accion y plataformas basada en Dragon Ball, con combates rapidos, exploracion lateral y batallas contra jefes clasicos.",
    year: "2004",
    players: "1",
    status: "ready",
  },
  {
    slug: "metal-slug-2",
    title: "Metal Slug 2",
    system: "MAME",
    core: "arcade",
    romUrl: "/roms/mame/mslug2.zip",
    coverUrl: "/covers/mame/mslug2.jpg",
    biosUrl: "/roms/mame/neogeo.zip",
    description:
      "Arcade run and gun de SNK con accion intensa, vehiculos, prisioneros por rescatar y combates cooperativos contra ejercitos y criaturas inesperadas.",
    year: "1998",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "marvel-vs-capcom",
    title: "Marvel vs. Capcom",
    system: "PlayStation",
    core: "psx",
    romUrl:
      "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Marvel-vs-Capcom.chd",
    coverUrl: "/covers/ps1/Marvel-Vs.Capcom.jpg",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "Juego de peleas 2D que enfrenta a los heroes de Marvel contra los personajes de Capcom. Combina ataques especiales, asistencias y combos devastadores en combates frenéticos.",
    year: "1999",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "crash-bandicoot",
    title: "Crash Bandicoot",
    system: "PlayStation",
    core: "psx",
    romUrl:
      "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Crash-Bandicoot.chd",
    coverUrl: "/covers/ps1/crash_bandicoot.jpeg",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "Plataformas 3D clasico de PlayStation. Controla a Crash a traves de niveles llenos de obstaculos, cajas y enemigos mientras derrotas al Doctor Neo Cortex.",
    year: "1996",
    players: "1",
    status: "ready",
  },
  {
    slug: "bloody-roar-2",
    title: "Bloody Roar 2",
    system: "PlayStation",
    core: "psx",
    romUrl:
      "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Bloody-Roar-II.chd",
    coverUrl: "/covers/ps1/Bloody_Roar_II.jpg",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "Juego de peleas 3D donde los luchadores se transforman en bestias poderosas. Combina combos rápidos con transformaciones animales para dominar el ring.",
    year: "1999",
    players: "1-2",
    status: "ready",
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}

export function getSystems() {
  return Array.from(new Set(games.map((game) => game.system)));
}
