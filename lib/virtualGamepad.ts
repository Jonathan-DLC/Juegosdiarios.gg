import type { EmulatorCore } from "./games";

/**
 * Returns EmulatorJS virtual-gamepad configuration tuned for each core.
 *
 * EmulatorJS already renders a default on-screen gamepad on touch devices,
 * but the default layout uses a joystick rather than a D-pad for many cores
 * and may not label the buttons in the most intuitive way. These overrides
 * fix that per system.
 *
 * @see https://emulatorjs.org/docs/options — EJS_VirtualGamepadSettings
 */

type VirtualButton = {
  type: "button";
  text: string;
  id: string;
  location: "left" | "right" | "center";
  fontSize?: number;
  left?: number;
  right?: number;
  top?: number;
  bold?: boolean;
};

type VirtualZone = {
  type: "zone";
  location: "left" | "right" | "center";
  inputValues: number[];
  left?: number;
  right?: number;
  top?: number;
  joystickInput?: boolean;
  inputMode?: "dpad";
};

type VirtualGamepadElement = VirtualButton | VirtualZone;

// Common helper configs
const dpadLeft: VirtualZone = {
  type: "zone",
  location: "left",
  inputValues: [4, 5, 6, 7],
  left: 0,
  top: 0,
  joystickInput: false,
  inputMode: "dpad",
};

const startSelectCenter = (
  startId = "start",
  selectId = "select",
  startText = "START",
  selectText = "SELECT"
): VirtualButton[] => [
  {
    type: "button",
    text: startText,
    id: startId,
    location: "center",
    fontSize: 12,
  },
  {
    type: "button",
    text: selectText,
    id: selectId,
    location: "center",
    fontSize: 12,
  },
];

/** Per-core virtual gamepad layouts */
const configs: Partial<Record<EmulatorCore, VirtualGamepadElement[]>> = {
  // --- NES: D-pad + A/B + Start/Select ---
  nes: [
    dpadLeft,
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "A", id: "a", location: "right" },
    ...startSelectCenter(),
  ],

  // --- SNES: D-pad + A/B/X/Y + L/R + Start/Select ---
  snes: [
    dpadLeft,
    { type: "button", text: "Y", id: "y", location: "right" },
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "X", id: "x", location: "right" },
    { type: "button", text: "A", id: "a", location: "right" },
    { type: "button", text: "L", id: "l", location: "left", fontSize: 12 },
    { type: "button", text: "R", id: "r", location: "right", fontSize: 12 },
    ...startSelectCenter(),
  ],

  // --- GBA: D-pad + A/B + L/R + Start/Select ---
  gba: [
    dpadLeft,
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "A", id: "a", location: "right" },
    { type: "button", text: "L", id: "l", location: "left", fontSize: 12 },
    { type: "button", text: "R", id: "r", location: "right", fontSize: 12 },
    ...startSelectCenter(),
  ],

  // --- GB: same as GBA (Game Boy / Game Boy Color) ---
  gb: [
    dpadLeft,
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "A", id: "a", location: "right" },
    ...startSelectCenter(),
  ],

  // --- N64: D-pad + A/B + L/R/Z + Start + Joystick ---
  n64: [
    {
      type: "zone",
      location: "left",
      inputValues: [4, 5, 6, 7],
      left: 0,
      top: 0,
      joystickInput: true,
    },
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "A", id: "a", location: "right" },
    { type: "button", text: "L", id: "l", location: "left", fontSize: 12 },
    { type: "button", text: "R", id: "r", location: "right", fontSize: 12 },
    { type: "button", text: "Z", id: "l2", location: "left", fontSize: 12 },
    {
      type: "button",
      text: "START",
      id: "start",
      location: "center",
      fontSize: 12,
    },
  ],

  // --- NDS: D-pad + A/B/X/Y + L/R + Start/Select ---
  nds: [
    dpadLeft,
    { type: "button", text: "Y", id: "y", location: "right" },
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "X", id: "x", location: "right" },
    { type: "button", text: "A", id: "a", location: "right" },
    { type: "button", text: "L", id: "l", location: "left", fontSize: 12 },
    { type: "button", text: "R", id: "r", location: "right", fontSize: 12 },
    ...startSelectCenter(),
  ],

  // --- PSX: D-pad + ✕/○/□/△ + L1/R1/L2/R2 + Start/Select ---
  psx: [
    dpadLeft,
    { type: "button", text: "✕", id: "a", location: "right", bold: true },
    { type: "button", text: "○", id: "b", location: "right", bold: true },
    { type: "button", text: "□", id: "y", location: "right", bold: true },
    { type: "button", text: "△", id: "x", location: "right", bold: true },
    { type: "button", text: "L1", id: "l", location: "left", fontSize: 12 },
    { type: "button", text: "R1", id: "r", location: "right", fontSize: 12 },
    { type: "button", text: "L2", id: "l2", location: "left", fontSize: 12 },
    { type: "button", text: "R2", id: "r2", location: "right", fontSize: 12 },
    ...startSelectCenter(),
  ],

  // --- Arcade / MAME / Neo Geo: D-pad + 1-4 action buttons + Coin/Start ---
  arcade: [
    dpadLeft,
    { type: "button", text: "1", id: "a", location: "right" },
    { type: "button", text: "2", id: "b", location: "right" },
    { type: "button", text: "3", id: "x", location: "right" },
    { type: "button", text: "4", id: "y", location: "right" },
    ...startSelectCenter("start", "select", "START", "COIN"),
  ],

  // --- Sega Genesis / Mega Drive: D-pad + A/B/C + X/Y/Z + Start ---
  segaMD: [
    dpadLeft,
    { type: "button", text: "A", id: "y", location: "right" },
    { type: "button", text: "B", id: "b", location: "right" },
    { type: "button", text: "C", id: "a", location: "right" },
    {
      type: "button",
      text: "START",
      id: "start",
      location: "center",
      fontSize: 12,
    },
  ],
};

// MAME reuses arcade config
configs.mame = configs.arcade;

/**
 * Returns the EJS_VirtualGamepadSettings array for a given core.
 * Returns `undefined` if no custom config is defined (EmulatorJS will use its defaults).
 */
export function getVirtualGamepadConfig(
  core: EmulatorCore
): VirtualGamepadElement[] | undefined {
  return configs[core];
}
