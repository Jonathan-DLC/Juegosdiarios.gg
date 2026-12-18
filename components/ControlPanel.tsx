import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CornerDownLeft,
  Info,
  Keyboard,
  LetterA,
  LetterE,
  LetterF,
  LetterG,
  LetterH,
  LetterI,
  LetterJ,
  LetterK,
  LetterL,
  LetterQ,
  LetterR,
  LetterS,
  LetterT,
  LetterV,
  LetterX,
  LetterZ,
  type LucideIcon,
} from "lucide-react";
import type { Binding, GameControls, KeyName } from "@/lib/controls";

type Size = "sm" | "md";
type ClusterKey = "arrows" | "tfgh" | "ijkl";
type SingleKey = Exclude<KeyName, ClusterKey | "tab">;

const SINGLE: Record<SingleKey, { Icon: LucideIcon; name: string }> = {
  z: { Icon: LetterZ, name: "Z" },
  x: { Icon: LetterX, name: "X" },
  a: { Icon: LetterA, name: "A" },
  s: { Icon: LetterS, name: "S" },
  q: { Icon: LetterQ, name: "Q" },
  e: { Icon: LetterE, name: "E" },
  r: { Icon: LetterR, name: "R" },
  v: { Icon: LetterV, name: "V" },
  enter: { Icon: CornerDownLeft, name: "Enter" },
};

/** Las cuatro teclas de un grupo, en el orden arriba, izquierda, abajo, derecha. */
const CLUSTERS: Record<ClusterKey, { icons: LucideIcon[]; name: string }> = {
  arrows: { icons: [ArrowUp, ArrowLeft, ArrowDown, ArrowRight], name: "Flechas" },
  tfgh: { icons: [LetterT, LetterF, LetterG, LetterH], name: "T F G H" },
  ijkl: { icons: [LetterI, LetterJ, LetterK, LetterL], name: "I J K L" },
};

function isCluster(key: KeyName): key is ClusterKey {
  return key === "arrows" || key === "tfgh" || key === "ijkl";
}

export function keyName(key: KeyName) {
  if (key === "tab") return "Tab";
  return isCluster(key) ? CLUSTERS[key].name : SINGLE[key].name;
}

const capBase =
  "flex shrink-0 items-center justify-center bg-[var(--text)] text-[var(--bg-deep)] shadow-[0_2px_0_#8e93a8]";
const capSize: Record<Size, string> = { sm: "h-7 min-w-7 rounded-[6px]", md: "h-9 min-w-9 rounded-[7px] shadow-[0_3px_0_#8e93a8]" };
const iconSize: Record<Size, string> = { sm: "size-4", md: "size-[18px]" };
const miniCap: Record<Size, string> = { sm: "size-[15px] rounded-[3px]", md: "size-[22px] rounded-[5px]" };
const miniIcon: Record<Size, string> = { sm: "size-[11px]", md: "size-3.5" };

/** Una tecla del teclado dibujada con su icono de Lucide. */
export function KeyCap({ keyId, size = "md" }: { keyId: KeyName; size?: Size }) {
  if (isCluster(keyId)) {
    const [Up, Left, Down, Right] = CLUSTERS[keyId].icons;
    const cell = `${capBase} ${miniCap[size]}`;
    return (
      <span aria-hidden className="grid shrink-0 grid-cols-3 gap-[2px]">
        <span className={`${cell} col-start-2 row-start-1`}>
          <Up className={miniIcon[size]} strokeWidth={2.6} />
        </span>
        <span className={`${cell} col-start-1 row-start-2`}>
          <Left className={miniIcon[size]} strokeWidth={2.6} />
        </span>
        <span className={`${cell} col-start-2 row-start-2`}>
          <Down className={miniIcon[size]} strokeWidth={2.6} />
        </span>
        <span className={`${cell} col-start-3 row-start-2`}>
          <Right className={miniIcon[size]} strokeWidth={2.6} />
        </span>
      </span>
    );
  }

  if (keyId === "tab") {
    return (
      <span aria-hidden className={`${capBase} ${capSize[size]} px-2 text-xs font-bold`}>
        Tab
      </span>
    );
  }

  const { Icon } = SINGLE[keyId];
  return (
    <span aria-hidden className={`${capBase} ${capSize[size]}`}>
      <Icon className={iconSize[size]} strokeWidth={2.6} />
    </span>
  );
}

/** Panel completo con lo que hace cada tecla en este juego. */
export function ControlPanel({ controls, id }: { controls: GameControls; id?: string }) {
  return (
    <section
      id={id}
      aria-labelledby="controles-titulo"
      className="keyboard-only rounded-2xl bg-[var(--surface)] px-5 py-6 ring-1 ring-[var(--line)] ring-inset sm:px-7"
    >
      <h2 id="controles-titulo" className="m-0 mb-5 flex items-center gap-2.5 text-base font-semibold text-[var(--text)]">
        <Keyboard aria-hidden className="size-5 text-[var(--muted)]" />
        Controles con teclado
      </h2>

      {controls.note ? <Note text={controls.note} /> : null}

      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-x-6 gap-y-4 p-0">
        {controls.bindings.map((binding) => (
          <li key={`${binding.key}-${binding.action}`} className="flex items-center gap-3.5">
            <span className="flex w-[74px] shrink-0 justify-center">
              <KeyCap keyId={binding.key} />
            </span>
            <BindingLabel binding={binding} />
          </li>
        ))}
      </ul>

      <p className="mt-5 mb-0 text-sm text-[var(--muted)]">
        Son las teclas por defecto del emulador. Puedes cambiarlas en sus ajustes o jugar con un mando.
      </p>
    </section>
  );
}

function BindingLabel({ binding }: { binding: Binding }) {
  return (
    <p className="m-0 min-w-0 text-[15px] leading-snug">
      <span className="sr-only">{keyName(binding.key)}: </span>
      <strong className="font-semibold">{binding.action}</strong>
      <br />
      <span className="text-sm text-[var(--muted)]">
        {binding.pad} en el mando
      </span>
    </p>
  );
}

function Note({ text }: { text: string }) {
  return (
    <p className="mt-0 mb-5 flex items-start gap-2.5 rounded-lg bg-[var(--bg-deep)] px-3.5 py-3 text-sm leading-snug text-[var(--text-soft)]">
      <Info aria-hidden className="mt-px size-4 shrink-0 text-[var(--glow)]" />
      {text}
    </p>
  );
}

/** Las primeras teclas del juego, en una línea, para la portada. */
export function KeyHints({ controls, limit = 4 }: { controls: GameControls; limit?: number }) {
  return (
    <>
      {controls.note ? <p className="mt-0 mb-3 text-sm leading-snug text-[var(--text-soft)]">{controls.note}</p> : null}
      <ul aria-label="Teclas principales" className="m-0 flex list-none flex-wrap gap-x-5 gap-y-3 p-0">
        {controls.bindings.slice(0, limit).map((binding) => (
          <li key={`${binding.key}-${binding.action}`} className="flex items-center gap-2 text-sm text-[var(--text-soft)]">
            <KeyCap keyId={binding.key} size="sm" />
            <span className="sr-only">{keyName(binding.key)}:</span>
            {shortAction(binding.action)}
          </li>
        ))}
      </ul>
    </>
  );
}

/** "Saltar (mantener para más alto)" → "saltar" para la línea corta. */
function shortAction(action: string) {
  const short = action.replace(/ \(.*\)$/, "");
  return short.charAt(0).toLowerCase() + short.slice(1);
}
