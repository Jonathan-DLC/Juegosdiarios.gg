/**
 * Controles con teclado de cada juego.
 *
 * Las teclas son las que EmulatorJS asigna por defecto (defaultControllers en
 * emulator.js) y cada núcleo las pasa al botón del mando original:
 *
 *   Tecla   Mando RetroPad   NES/SNES/GBA/DS   N64        PlayStation   Arcade (FBNeo, MAME 2003)
 *   X       B                B                 A          ✕             botón 1 (Neo Geo A)
 *   Z       A                A                 —          ○             botón 2 (Neo Geo B)
 *   S       Y                Y                 B          □             botón 3 (Neo Geo C)
 *   A       X                X                 —          △             botón 4 (Neo Geo D)
 *   Q / E   L / R            L / R             L / R      L1 / R1
 *   Tab / R L2 / R2          —                 Z / —      L2 / R2
 *   V       Select           Select            —          Select        meter moneda
 *   Enter   Start            Start             Start      Start         empezar
 *   T F G H stick izquierdo   —                stick      —
 *   I J K L stick derecho     —                botones C  —
 *
 * Si el jugador cambia las teclas en los ajustes del emulador, esto no lo refleja.
 */

export type KeyName =
  | "arrows"
  | "tfgh"
  | "ijkl"
  | "z"
  | "x"
  | "a"
  | "s"
  | "q"
  | "e"
  | "r"
  | "tab"
  | "v"
  | "enter";

export type Binding = {
  key: KeyName;
  /** Qué hace en este juego. */
  action: string;
  /** El botón del mando original, para quien lo conozca. */
  pad: string;
};

export type GameControls = {
  bindings: Binding[];
  /** Aviso que hace falta antes de jugar (por ejemplo, la moneda en arcade). */
  note?: string;
};

const move = (pad = "cruceta"): Binding => ({ key: "arrows", action: "Moverse", pad });
const pause: Binding = { key: "enter", action: "Pausa", pad: "Start" };

const ARCADE_NOTE = "Pulsa V para meter una moneda y Enter para empezar.";
const arcadeStart: Binding[] = [
  { key: "v", action: "Meter moneda", pad: "Coin" },
  { key: "enter", action: "Empezar", pad: "Start" },
];

const N64_NOTE = "En Nintendo 64 la palanca se mueve con T F G H y la cámara con I J K L. Las flechas son la cruceta.";

const metalSlug: GameControls = {
  note: ARCADE_NOTE,
  bindings: [
    move("palanca"),
    { key: "x", action: "Disparar", pad: "botón A" },
    { key: "z", action: "Saltar", pad: "botón B" },
    { key: "s", action: "Lanzar granada", pad: "botón C" },
    ...arcadeStart,
  ],
};

const kof: GameControls = {
  note: ARCADE_NOTE,
  bindings: [
    move("palanca"),
    { key: "x", action: "Puño débil", pad: "botón A" },
    { key: "z", action: "Patada débil", pad: "botón B" },
    { key: "s", action: "Puño fuerte", pad: "botón C" },
    { key: "a", action: "Patada fuerte", pad: "botón D" },
    ...arcadeStart,
  ],
};

const beatEmUp = (attack: string, jump: string): GameControls => ({
  note: ARCADE_NOTE,
  bindings: [
    move("palanca"),
    { key: "x", action: attack, pad: "botón 1" },
    { key: "z", action: jump, pad: "botón 2" },
    ...arcadeStart,
  ],
});

const donkeyKongTeam: GameControls = {
  bindings: [
    move(),
    { key: "x", action: "Saltar", pad: "B" },
    { key: "s", action: "Correr, rodar y coger barriles", pad: "Y" },
    { key: "z", action: "Formar equipo", pad: "A" },
    pause,
  ],
};

const residentEvil: GameControls = {
  bindings: [
    move(),
    { key: "x", action: "Acción y atacar", pad: "✕" },
    { key: "s", action: "Correr (mantener)", pad: "□" },
    { key: "e", action: "Apuntar (mantener)", pad: "R1" },
    { key: "enter", action: "Estado e inventario", pad: "Start" },
  ],
};

export const GAME_CONTROLS: Record<string, GameControls> = {
  // NES
  contra: {
    bindings: [
      { key: "arrows", action: "Moverse y apuntar", pad: "cruceta" },
      { key: "x", action: "Disparar", pad: "B" },
      { key: "z", action: "Saltar", pad: "A" },
      pause,
    ],
  },
  "super-mario-bros-3": {
    bindings: [
      move(),
      { key: "z", action: "Saltar (mantener para más alto)", pad: "A" },
      { key: "x", action: "Correr, coger caparazones y coletazo", pad: "B" },
      pause,
    ],
  },
  "kirbys-adventure": {
    bindings: [
      move(),
      { key: "z", action: "Saltar (repite para flotar)", pad: "A" },
      { key: "x", action: "Inhalar y usar el poder", pad: "B" },
      { key: "v", action: "Soltar el poder", pad: "Select" },
      pause,
    ],
  },

  // SNES
  "donkey-kong-country": {
    bindings: [
      move(),
      { key: "x", action: "Saltar", pad: "B" },
      { key: "s", action: "Correr, rodar y coger barriles", pad: "Y" },
      { key: "z", action: "Cambiar de Kong", pad: "A" },
      pause,
    ],
  },
  "donkey-kong-country-2": donkeyKongTeam,
  "donkey-kong-country-3": donkeyKongTeam,
  "mega-man-x": {
    bindings: [
      move(),
      { key: "s", action: "Disparar (mantener para cargar)", pad: "Y" },
      { key: "x", action: "Saltar", pad: "B" },
      { key: "z", action: "Impulso", pad: "A" },
      { key: "q", action: "Arma anterior", pad: "L" },
      { key: "e", action: "Arma siguiente", pad: "R" },
      pause,
    ],
  },
  "super-bomberman-5": {
    bindings: [move(), { key: "z", action: "Poner bomba", pad: "A" }, pause],
  },
  "super-mario-world": {
    bindings: [
      move(),
      { key: "x", action: "Saltar", pad: "B" },
      { key: "z", action: "Salto giratorio", pad: "A" },
      { key: "s", action: "Correr, coger y lanzar fuego", pad: "Y" },
      { key: "v", action: "Soltar el objeto de reserva", pad: "Select" },
      pause,
    ],
  },
  "ultimate-mortal-kombat-3": {
    bindings: [
      move(),
      { key: "s", action: "Puño alto", pad: "Y" },
      { key: "x", action: "Puño bajo", pad: "B" },
      { key: "a", action: "Patada alta", pad: "X" },
      { key: "z", action: "Patada baja", pad: "A" },
      { key: "q", action: "Bloquear", pad: "L" },
      { key: "e", action: "Correr", pad: "R" },
      pause,
    ],
  },
  "x-men-mutant-apocalypse": {
    note: "Los poderes mutantes salen con combinaciones de flechas seguidas de S.",
    bindings: [
      move(),
      { key: "s", action: "Atacar", pad: "Y" },
      { key: "x", action: "Saltar", pad: "B" },
      pause,
    ],
  },
  "zombies-ate-my-neighbors": {
    bindings: [
      { key: "arrows", action: "Moverse y apuntar", pad: "cruceta" },
      { key: "s", action: "Disparar el arma", pad: "Y" },
      { key: "x", action: "Cambiar de arma", pad: "B" },
      { key: "a", action: "Usar objeto especial", pad: "X" },
      { key: "z", action: "Cambiar de objeto", pad: "A" },
      { key: "q", action: "Radar", pad: "L" },
      pause,
    ],
  },

  // Game Boy Advance
  "dragon-ball-advanced-adventure": {
    bindings: [
      move(),
      { key: "z", action: "Saltar", pad: "A" },
      { key: "x", action: "Atacar (repite para combo)", pad: "B" },
      { key: "q", action: "Giro con el báculo", pad: "L" },
      { key: "e", action: "Cargar ki y Kamehameha", pad: "R" },
      pause,
    ],
  },
  "wario-land-4": {
    bindings: [
      move(),
      { key: "z", action: "Saltar", pad: "A" },
      { key: "x", action: "Embestir", pad: "B" },
      { key: "e", action: "Carrera embestida", pad: "R" },
      pause,
    ],
  },
  "zelda-minish-cap": {
    bindings: [
      move(),
      { key: "x", action: "Espada u objeto equipado", pad: "B" },
      { key: "z", action: "Objeto equipado y hablar", pad: "A" },
      { key: "e", action: "Acción: rodar, abrir, coger", pad: "R" },
      { key: "q", action: "Fusionar kinstones", pad: "L" },
      { key: "v", action: "Pedir pista a Ezlo", pad: "Select" },
      { key: "enter", action: "Menú", pad: "Start" },
    ],
  },

  // Nintendo DS
  "castlevania-dawn-of-sorrow": {
    note: "El ratón hace de lápiz en la pantalla táctil, por ejemplo para dibujar sellos mágicos.",
    bindings: [
      move(),
      { key: "s", action: "Atacar", pad: "Y" },
      { key: "x", action: "Saltar", pad: "B" },
      { key: "a", action: "Ataque especial", pad: "X" },
      { key: "e", action: "Alma guardiana", pad: "R" },
      { key: "q", action: "Habilidad", pad: "L" },
      { key: "z", action: "Cambiar equipo", pad: "A" },
      pause,
    ],
  },
  "new-super-mario-bros": {
    bindings: [
      move(),
      { key: "z", action: "Saltar (mantener para más alto)", pad: "A" },
      { key: "s", action: "Correr y coger caparazones", pad: "Y" },
      { key: "x", action: "Saltar", pad: "B" },
      pause,
    ],
  },

  // Nintendo 64
  "super-mario-64": {
    note: N64_NOTE,
    bindings: [
      { key: "tfgh", action: "Moverse", pad: "palanca" },
      { key: "x", action: "Saltar", pad: "A" },
      { key: "s", action: "Golpear", pad: "B" },
      { key: "tab", action: "Agacharse y culetazo", pad: "Z" },
      { key: "ijkl", action: "Mover la cámara", pad: "botones C" },
      { key: "e", action: "Cambiar la cámara", pad: "R" },
      pause,
    ],
  },
  "zelda-ocarina-of-time": {
    note: N64_NOTE,
    bindings: [
      { key: "tfgh", action: "Moverse", pad: "palanca" },
      { key: "x", action: "Acción: hablar, abrir, rodar", pad: "A" },
      { key: "s", action: "Espada", pad: "B" },
      { key: "tab", action: "Fijar objetivo", pad: "Z" },
      { key: "e", action: "Escudo", pad: "R" },
      { key: "ijkl", action: "Objetos (J, K, L) y mirar (I)", pad: "botones C" },
      { key: "enter", action: "Menú", pad: "Start" },
    ],
  },
  "mario-kart-amped-up": {
    note: N64_NOTE,
    bindings: [
      { key: "tfgh", action: "Girar", pad: "palanca" },
      { key: "x", action: "Acelerar", pad: "A" },
      { key: "s", action: "Frenar y marcha atrás", pad: "B" },
      { key: "tab", action: "Usar objeto", pad: "Z" },
      { key: "e", action: "Saltar y derrapar", pad: "R" },
      pause,
    ],
  },

  // PlayStation
  "marvel-vs-capcom": {
    bindings: [
      move(),
      { key: "s", action: "Puño débil", pad: "□" },
      { key: "a", action: "Puño medio", pad: "△" },
      { key: "e", action: "Puño fuerte", pad: "R1" },
      { key: "x", action: "Patada débil", pad: "✕" },
      { key: "z", action: "Patada media", pad: "○" },
      { key: "r", action: "Patada fuerte", pad: "R2" },
      pause,
    ],
  },
  "crash-bandicoot": {
    bindings: [
      move(),
      { key: "x", action: "Saltar", pad: "✕" },
      { key: "s", action: "Girar", pad: "□" },
      { key: "a", action: "Ver frutas y vidas", pad: "△" },
      pause,
    ],
  },
  "bloody-roar-2": {
    bindings: [
      move(),
      { key: "s", action: "Puñetazo", pad: "□" },
      { key: "x", action: "Patada", pad: "✕" },
      { key: "z", action: "Transformarse en bestia", pad: "○" },
      { key: "a", action: "Agarre", pad: "△" },
      { key: "e", action: "Guardia fuerte", pad: "R1" },
      pause,
    ],
  },
  "resident-evil": residentEvil,
  "resident-evil-3": {
    bindings: [
      move(),
      { key: "x", action: "Acción y atacar", pad: "✕" },
      { key: "s", action: "Correr (abajo + □ para girar)", pad: "□" },
      { key: "e", action: "Apuntar y esquivar", pad: "R1" },
      { key: "a", action: "Cancelar", pad: "△" },
      { key: "z", action: "Inventario", pad: "○" },
      { key: "tab", action: "Mapa", pad: "L2" },
      pause,
    ],
  },
  "silent-hill": {
    bindings: [
      move(),
      { key: "x", action: "Atacar, examinar y usar", pad: "✕" },
      { key: "s", action: "Correr (mantener)", pad: "□" },
      { key: "r", action: "Sacar el arma (mantener)", pad: "R2" },
      { key: "z", action: "Encender y apagar la linterna", pad: "○" },
      { key: "a", action: "Mapa", pad: "△" },
      { key: "v", action: "Inventario", pad: "Select" },
      pause,
    ],
  },
  "castlevania-symphony-of-the-night": {
    bindings: [
      move(),
      { key: "x", action: "Saltar", pad: "✕" },
      { key: "s", action: "Atacar (mano derecha)", pad: "□" },
      { key: "z", action: "Atacar (mano izquierda)", pad: "○" },
      { key: "a", action: "Retroceder", pad: "△" },
      { key: "v", action: "Mapa", pad: "Select" },
      { key: "enter", action: "Pausa y equipo", pad: "Start" },
    ],
  },

  // Arcade
  "metal-slug": metalSlug,
  "metal-slug-2": metalSlug,
  "metal-slug-3": metalSlug,
  "metal-slug-4": metalSlug,
  "metal-slug-5": metalSlug,
  "kof-98": kof,
  "kof-2002": kof,
  "cadillacs-and-dinosaurs": beatEmUp("Atacar", "Saltar"),
  "the-punisher": beatEmUp("Atacar", "Saltar"),
  "sunset-riders": beatEmUp("Disparar", "Saltar"),
  "golden-axe-revenge-of-death-adder": {
    note: ARCADE_NOTE,
    bindings: [
      move("palanca"),
      { key: "x", action: "Atacar", pad: "botón 1" },
      { key: "z", action: "Saltar", pad: "botón 2" },
      { key: "s", action: "Magia", pad: "botón 3" },
      ...arcadeStart,
    ],
  },
};

/** Las teclas por defecto, para un juego del que aún no hay controles anotados. */
const GENERIC: GameControls = {
  bindings: [
    move(),
    { key: "z", action: "Botón A", pad: "A" },
    { key: "x", action: "Botón B", pad: "B" },
    { key: "a", action: "Botón X", pad: "X" },
    { key: "s", action: "Botón Y", pad: "Y" },
    { key: "v", action: "Select", pad: "Select" },
    { key: "enter", action: "Start", pad: "Start" },
  ],
};

export function getGameControls(slug: string): GameControls {
  return GAME_CONTROLS[slug] ?? GENERIC;
}
