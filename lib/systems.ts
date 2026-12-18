/** Color de la minimarquesina y nombre corto de cada sistema del catálogo. */
type SystemStyle = {
  short: string;
  color: string;
};

const SYSTEM_STYLES: Record<string, SystemStyle> = {
  Arcade: { short: "Arcade", color: "#DDB23C" },
  NES: { short: "NES", color: "#DF867E" },
  SNES: { short: "SNES", color: "#C3B8ED" },
  PlayStation: { short: "PS1", color: "#A5CEE9" },
  "Nintendo 64": { short: "N64", color: "#92CCA7" },
  "Game Boy Advance": { short: "GBA", color: "#E1B489" },
  "Nintendo DS": { short: "DS", color: "#ECB1CF" },
};

const FALLBACK: SystemStyle = { short: "", color: "#EEE9DD" };

export function getSystemStyle(system: string): SystemStyle {
  return SYSTEM_STYLES[system] ?? { ...FALLBACK, short: system };
}
