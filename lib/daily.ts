import type { Game } from "@/lib/games";

/** Zona horaria en la que cambia el juego del día (a medianoche). */
export const DAILY_TIME_ZONE = "America/Bogota";

/** Fecha local en formato YYYY-MM-DD dentro de la zona horaria indicada. */
function dateKey(date: Date, zone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** FNV-1a: hash corto y estable para repartir los días entre los juegos. */
function hash(text: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Elige el juego del día de forma determinista: todos los visitantes ven el
 * mismo juego durante el día y cambia a medianoche en DAILY_TIME_ZONE.
 */
export function getDailyGame(games: Game[], date = new Date()) {
  const ready = games.filter((game) => game.status === "ready");
  const pool = ready.length > 0 ? ready : games;
  const key = dateKey(date, DAILY_TIME_ZONE);
  const game = pool[hash(key) % pool.length];

  const label = new Intl.DateTimeFormat("es", {
    timeZone: DAILY_TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);

  return { game, dateLabel: label.charAt(0).toUpperCase() + label.slice(1) };
}
