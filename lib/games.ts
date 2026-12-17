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
  | "mame"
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
    romUrl: "/roms/nes/Contra%20(USA).nes",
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
    system: "Arcade",
    core: "arcade",
    romUrl:
      "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/mslug2.zip",
    coverUrl: "/covers/mame/mslug2.jpg",
    biosUrl: "/neogeo.zip",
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
  {
    slug: "super-mario-bros-3",
    title: "Super Mario Bros 3",
    system: "NES",
    core: "nes",
    romUrl: "/roms/nes/Super_Mario_Bros_3.nes",
    coverUrl: "/covers/nes/super-mario-3.jpeg",
    description:
      "Clásico juego de plataformas de Mario, el tercero de la saga. Explora mundos variados, consigue increíbles power-ups y salva a la princesa Peach de Bowser y los Koopalings.",
    year: "1988",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "kirbys-adventure",
    title: "Kirby's Adventure",
    system: "NES",
    core: "nes",
    romUrl: "/roms/nes/Kirby%27s_Adventure.nes",
    coverUrl: "/covers/nes/kirby.jpeg",
    description:
      "Acompaña a Kirby en su increíble aventura por Dream Land. Absorbe a tus enemigos para copiar sus habilidades y devolver los sueños a los habitantes del mundo.",
    year: "1993",
    players: "1",
    status: "ready",
  },
  {
    slug: "donkey-kong-country",
    title: "Donkey Kong Country",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Donkey_Kong_Country.smc",
    coverUrl: "/covers/snes/Donkey-Kong-Country.jpg",
    description:
      "El clásico original en el que Donkey y Diddy Kong recorren la isla para recuperar sus preciadas bananas robadas por el rey K. Rool.",
    year: "1994",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "donkey-kong-country-2",
    title: "Donkey Kong Country 2",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Donkey_Kong_Country_2.sfc",
    coverUrl: "/covers/snes/Donkey-Kong-Country_2.jpg",
    description:
      "Diddy y Dixie Kong se embarcan en una misión en la Isla Cocodrilo para rescatar a Donkey Kong del malvado Kaptain K. Rool.",
    year: "1995",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "mega-man-x",
    title: "Mega Man X",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Mega_Man_X.sfc",
    coverUrl: "/covers/snes/mega_man_X.jpg",
    description:
      "La primera entrega de la serie X. Toma el control de Mega Man X, consigue armaduras y asimila los poderes de los Mavericks rebeldes.",
    year: "1993",
    players: "1",
    status: "ready",
  },
  {
    slug: "super-bomberman-5",
    title: "Super Bomberman 5",
    system: "SNES",
    core: "snes",
    romUrl:
      "/roms/snes/Super%20Bomberman%205%20(Japan)%20%5BT-En%20by%20Psyklax%20Beta%5D%20%5BAdd%20by%20Svambo%20v1.0%5D%20%5Bi%5D.sfc",
    coverUrl: "/covers/snes/bomberman_5.jpg",
    description:
      "La explosiva quinta entrega de Bomberman con una gran variedad de escenarios, power-ups locos y la posibilidad de montar criaturas en frenéticas batallas multijugador.",
    year: "1997",
    players: "1-4",
    status: "ready",
  },
  {
    slug: "super-mario-world",
    title: "Super Mario World",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Super_Mario_World.smc",
    coverUrl: "/covers/snes/super-mario-world.jpg",
    description:
      "La legendaria aventura en 16 bits de Mario y Luigi en la Tierra de los Dinosaurios. Además, este juego marca la primera aparición del dinosaurio Yoshi.",
    year: "1990",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "ultimate-mortal-kombat-3",
    title: "Ultimate Mortal Kombat 3",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Ultimate_Mortal_Kombat_3.sfc",
    coverUrl: "/covers/snes/mortal_kombar_3.jpeg",
    description:
      "La versión definitiva de MK3, con un roster mucho más grande, fatalities brutales y los kombates frenéticos que definieron los juegos de pelea de la época.",
    year: "1996",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "x-men-mutant-apocalypse",
    title: "X-Men Mutant Apocalypse",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/X-Men_Mutant_Apocalypse.sfc",
    coverUrl: "/covers/snes/X-Men_Mutant_Apocalypse.jpeg",
    description:
      "Controla a los icónicos X-Men (Wolverine, Cyclops, Psylocke, Gambit y Beast) y usa sus habilidades mutantes únicas en este desafiante beat 'em up.",
    year: "1994",
    players: "1",
    status: "ready",
  },
  {
    slug: "zombies-ate-my-neighbors",
    title: "Zombies Ate My Neighbors",
    system: "SNES",
    core: "snes",
    romUrl: "/roms/snes/Zombies%20Ate%20My%20Neighbors%20(USA).sfc",
    coverUrl: "/covers/snes/zombies_ate_my_neighbors.jpg",
    description:
      "Salva a tus vecinos de una masiva invasión de zombis y monstruos de película clase B, utilizando un arsenal estrafalario en compañía de un amigo.",
    year: "1993",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "wario-land-4",
    title: "Wario Land 4",
    system: "Game Boy Advance",
    core: "gba",
    romUrl: "/roms/gba/0169%20-%20Wario%20Land%204%20(E)(Mode7).gba",
    coverUrl: "/covers/gba/warioland4.jpg",
    description:
      "Únete a Wario en una emocionante búsqueda por el tesoro dentro de una pirámide legendaria. Resuelve puzzles, vence jefes y escapa antes de que el tiempo se agote.",
    year: "2001",
    players: "1",
    status: "ready",
  },
  {
    slug: "zelda-minish-cap",
    title: "The Legend of Zelda: The Minish Cap",
    system: "Game Boy Advance",
    core: "gba",
    romUrl:
      "/roms/gba/1758%20-%20The%20Legend%20of%20Zelda%20-%20The%20Minish%20Cap%20(E)(Independent).gba",
    coverUrl: "/covers/gba/zelda.jpg",
    description:
      "Explora Hyrule encogiendo tu tamaño gracias a un gorro mágico parlante llamado Ezlo, y descubre el mundo oculto de los Minish.",
    year: "2004",
    players: "1",
    status: "ready",
  },
  {
    slug: "castlevania-dawn-of-sorrow",
    title: "Castlevania: Dawn of Sorrow",
    system: "Nintendo DS",
    core: "nds",
    romUrl:
      "/roms/nds/0105%20-%20Castlevania%20-%20Dawn%20of%20Sorrow%20(Europe)%20(En%2CFr%2CDe%2CEs%2CIt).nds",
    coverUrl: "/covers/nds/Castlevania+-+Dawn+of+Sorrow.jpg",
    description:
      "Un año después de Aria of Sorrow, Soma Cruz debe infiltrarse en el culto de un nuevo antagonista para evitar la resurrección de Drácula, utilizando su poder de absorber almas.",
    year: "2005",
    players: "1",
    status: "ready",
  },
  {
    slug: "new-super-mario-bros",
    title: "New Super Mario Bros.",
    system: "Nintendo DS",
    core: "nds",
    romUrl:
      "/roms/nds/0479%20-%20New%20Super%20Mario%20Bros.%20(Europe)%20(En%2CFr%2CDe%2CEs%2CIt).nds",
    coverUrl: "/covers/nds/New+Super+Mario+Bros.jpg",
    description:
      "El clásico juego de plataformas 2D de Mario renovado con gráficos 3D. Encuentra la MegaChampiñón, explora 8 mundos con secretos y salva a Peach de Bowser Jr.",
    year: "2006",
    players: "1",
    status: "ready",
  },
  {
    slug: "super-mario-64",
    title: "Super Mario 64",
    system: "Nintendo 64",
    core: "n64",
    romUrl: "/roms/n64/Super_Mario_64.z64",
    coverUrl: "/covers/n64/super-mario-64-u-nintendo-64.png",
    description:
      "La primera aventura en 3D de Mario. Explora el castillo de la Princesa Peach, recolecta las superestrellas saltando a través de los cuadros mágicos y derrota a Bowser.",
    year: "1996",
    players: "1",
    status: "ready",
  },
  {
    slug: "zelda-ocarina-of-time",
    title: "The Legend of Zelda: Ocarina of Time",
    system: "Nintendo 64",
    core: "n64",
    romUrl: "/roms/n64/Legend_of_Zelda_Ocarina%20of%20Time.z64",
    coverUrl: "/covers/n64/zelda_ocarina.jpg",
    description:
      "Ayuda a Link a detener a Ganondorf viajando a través del tiempo con la Ocarina. Un clásico atemporal y una de las aventuras más aclamadas de la historia.",
    year: "1998",
    players: "1",
    status: "ready",
  },
  {
    slug: "mario-kart-amped-up",
    title: "Mario Kart 64",
    system: "Nintendo 64",
    core: "n64",
    romUrl: "/roms/n64/Mario_kart_Amped_Up_v2.92.z64",
    coverUrl: "/covers/n64/Mario-Kart-64-Amped-Up.jpg",
    description:
      "Compite con tus personajes favoritos en divertidas y caóticas carreras utilizando divertidos objetos para llegar en primer lugar.",
    year: "1996",
    players: "1-4",
    status: "ready",
  },
  {
    slug: "kof-98",
    title: "The King of Fighters '98",
    system: "Arcade",
    core: "arcade",
    romUrl:
      "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/kof98.zip",
    coverUrl: "/covers/mame/kof98.jpg",
    biosUrl: "/neogeo.zip",
    description:
      "El aclamado juego de lucha crossover de SNK que reúne a los mejores luchadores de la franquicia en un torneo épico.",
    year: "1998",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "cadillacs-and-dinosaurs",
    title: "Cadillacs and Dinosaurs",
    system: "Arcade",
    core: "mame",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/dino.zip",
    coverUrl: "/covers/mame/dino.jpg",
    description:
      "Un clásico y divertido Beat 'em up donde deberás abrirte paso a golpes en un mundo donde humanos y dinosaurios conviven.",
    year: "1993",
    players: "1-3",
    status: "ready",
  },
  {
    slug: "golden-axe-revenge-of-death-adder",
    title: "Golden Axe: The Revenge of Death Adder",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/ga2.zip",
    coverUrl:
      "/covers/mame/golden-axe-the-revenge-of-death-adder-world-big.png",
    description:
      "Secuela del clásico beat 'em up de Sega. Avanza por escenarios épicos con nuevos personajes y habilidades, enfrentando hordas de enemigos y poderosos jefes en este aclamado arcade.",
    year: "1992",
    players: "1-4",
    status: "ready",
  },
  {
    slug: "sunset-riders",
    title: "Sunset Riders",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/ssriders.zip",
    coverUrl: "/covers/mame/sunset-riders-4-players-ver-eac-big.png",
    description:
      "Run and gun de Konami ambientado en el salvaje oeste. Elimina forajidos a todo disparo, rescata rehenes y enfrenta jefes al estilo de los mejores westerns en este clásico de hasta 4 jugadores.",
    year: "1991",
    players: "1-4",
    status: "ready",
  },
  {
    slug: "resident-evil",
    title: "Resident Evil: Director's Cut",
    system: "PlayStation",
    core: "psx",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Resident-Evil.chd",
    coverUrl: "/covers/ps1/residentevil1.png",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "El survival horror clásico que lo inició todo. Investiga la misteriosa mansión Spencer con Chris Redfield o Jill Valentine y sobrevive a sus horrores.",
    year: "1997",
    players: "1",
    status: "ready",
  },
  {
    slug: "resident-evil-3",
    title: "Resident Evil 3: Nemesis",
    system: "PlayStation",
    core: "psx",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Resident-Evil-3.chd",
    coverUrl: "/covers/ps1/residentevil3nemesis.jpg",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "Jill Valentine intenta escapar de Raccoon City mientras es perseguida incansablemente por el arma biológica definitiva: Nemesis.",
    year: "1999",
    players: "1",
    status: "ready",
  },
  {
    slug: "silent-hill",
    title: "Silent Hill",
    system: "PlayStation",
    core: "psx",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Silent-Hill.chd",
    coverUrl: "/covers/ps1/silenthill1.jpg",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "Acompaña a Harry Mason en la búsqueda de su hija en el misterioso y perturbador pueblo de Silent Hill, envuelto en una densa niebla y pesadillas.",
    year: "1999",
    players: "1",
    status: "ready",
  },
  {
    slug: "castlevania-symphony-of-the-night",
    title: "Castlevania: Symphony of the Night",
    system: "PlayStation",
    core: "psx",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Castlevania-SotN.chd",
    coverUrl: "/covers/ps1/castlevaniasymphonyofthenight.jpg",
    biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
    description:
      "Explora el castillo de Drácula como Alucard en esta obra maestra que definió el género Metroidvania con elementos RPG y una banda sonora épica.",
    year: "1997",
    players: "1",
    status: "ready",
  },
  {
    slug: "the-punisher",
    title: "The Punisher",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/punisher.zip",
    coverUrl: "/covers/mame/the-punisher-world.png",
    description:
      "Conviértete en Frank Castle o Nick Fury en este increíble beat 'em up de Marvel. Elimina a los criminales y al mismísimo Kingpin usando todo el arsenal a tu disposición.",
    year: "1993",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "kof-2002",
    title: "The King of Fighters 2002",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/kof2002.zip",
    coverUrl: "/covers/mame/kof2002.jpg",
    biosUrl: "/neogeo.zip",
    description:
      "Regresa a las batallas por equipos de 3v3 en uno de los títulos más aclamados y competitivos de la saga KOF, con un extenso roster de luchadores legendarios.",
    year: "2002",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "metal-slug",
    title: "Metal Slug: Super Vehicle-001",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/mslug.zip",
    coverUrl: "/covers/mame/metalslug.jpg",
    biosUrl: "/neogeo.zip",
    description:
      "El inicio de la legendaria saga run and gun. Ábrete paso a tiros a través de líneas enemigas con Marco y Tarma usando potentes armas y el icónico tanque Metal Slug.",
    year: "1996",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "metal-slug-3",
    title: "Metal Slug 3",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/mslug3.zip",
    coverUrl: "/covers/mame/metalslug3.jpg",
    biosUrl: "/neogeo.zip",
    description:
      "La cumbre de la serie clásica. Explora múltiples caminos, enfréntate a zombis, alienígenas y enormes jefes finales en esta obra maestra del pixel art.",
    year: "2000",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "metal-slug-4",
    title: "Metal Slug 4",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/mslug4.zip",
    coverUrl: "/covers/mame/metalslug4.jpg",
    biosUrl: "/neogeo.zip",
    description:
      "Únete a los nuevos reclutas Trevor y Nadia. Descubre nuevas armas, vehículos y la mecánica del sistema de bonus metálico para maximizar tu puntuación.",
    year: "2002",
    players: "1-2",
    status: "ready",
  },
  {
    slug: "metal-slug-5",
    title: "Metal Slug 5",
    system: "Arcade",
    core: "arcade",
    romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/mslug5.zip",
    coverUrl: "/covers/mame/metalslug5.jpg",
    biosUrl: "/neogeo.zip",
    description:
      "Enfréntate al Ejército Ptolemaico en una aventura que introduce la mecánica del 'slide' (barrida) para esquivar balas y el Slug Gunner.",
    year: "2003",
    players: "1-2",
    status: "ready",
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}

/** "1" → "1 jugador", "1-2" → "1 o 2 jugadores", "1-4" → "1 a 4 jugadores". */
export function formatPlayers(players: string) {
  if (players === "1") return "1 jugador";
  const [min, max] = players.split("-");
  if (!max) return `${players} jugadores`;
  const joiner = Number(max) - Number(min) === 1 ? "o" : "a";
  return `${min} ${joiner} ${max} jugadores`;
}

export function getSystems() {
  return Array.from(new Set(games.map((game) => game.system)));
}
