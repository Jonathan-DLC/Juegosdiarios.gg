import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CornerDownLeft,
  Keyboard,
  LetterA,
  LetterS,
  LetterV,
  LetterX,
  LetterZ,
  type LucideIcon,
} from "lucide-react";

/**
 * Panel de control del mueble arcade con las teclas por defecto de EmulatorJS
 * (defaultControllers en emulator.js). Si el jugador las cambia en los ajustes
 * del emulador, este panel no lo refleja.
 */
const BUTTONS: { key: string; label: string; color: string; Icon: LucideIcon }[] = [
  { key: "Z", label: "Botón A", color: "#DDB23C", Icon: LetterZ },
  { key: "X", label: "Botón B", color: "#7DBDDE", Icon: LetterX },
  { key: "A", label: "Botón X", color: "#92CCA7", Icon: LetterA },
  { key: "S", label: "Botón Y", color: "#ECB1CF", Icon: LetterS },
  { key: "Enter", label: "Start", color: "#F7F1E2", Icon: CornerDownLeft },
  { key: "V", label: "Select", color: "#F7F1E2", Icon: LetterV },
];

export function ControlPanel({ id }: { id?: string }) {
  return (
    <section
      id={id}
      aria-labelledby="controles-titulo"
      className="keyboard-only rounded-b-[26px] border-t-[6px] border-[var(--panel-edge)] bg-[var(--panel)] px-5 py-6 sm:px-8"
    >
      <h2
        id="controles-titulo"
        className="m-0 mb-5 flex items-center gap-2.5 text-base font-semibold text-[var(--marquee-light)]"
      >
        <Keyboard aria-hidden className="size-5" />
        Controles con teclado
      </h2>

      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-x-5 gap-y-5 p-0">
        <li className="flex items-center gap-3.5">
          <ArrowKeys />
          <Label title="Moverse" detail="flechas" />
        </li>

        {BUTTONS.map(({ key, label, color, Icon }) => (
          <li key={key} className="flex items-center gap-3.5">
            <span
              aria-hidden
              className="flex size-12 shrink-0 items-center justify-center rounded-full text-[var(--cabinet-deep)] shadow-[inset_0_-6px_0_rgba(0,0,0,0.25)]"
              style={{ backgroundColor: color }}
            >
              <Icon className="size-[22px] -translate-y-0.5" strokeWidth={2.6} />
            </span>
            <Label title={label} detail={`tecla ${key}`} />
          </li>
        ))}
      </ul>

      <p className="mt-5 mb-0 text-sm text-[var(--muted)]">
        Son las teclas por defecto. Puedes cambiarlas en los ajustes del emulador o jugar con un mando.
      </p>
    </section>
  );
}

function Label({ title, detail }: { title: string; detail: string }) {
  return (
    <p className="m-0 text-[15px] leading-snug">
      <strong className="font-semibold">{title}</strong>
      <br />
      <span className="text-[var(--muted)]">{detail}</span>
    </p>
  );
}

const keycap =
  "flex size-[26px] items-center justify-center rounded-[6px] bg-[var(--cream)] text-[var(--cabinet-deep)] shadow-[0_3px_0_#8e93a8]";

/** Cuatro flechas en forma de T invertida, como en un teclado. */
function ArrowKeys() {
  return (
    <span aria-hidden className="grid shrink-0 grid-cols-3 gap-[3px]">
      <span className={`${keycap} col-start-2 row-start-1`}>
        <ArrowUp className="size-4" strokeWidth={2.6} />
      </span>
      <span className={`${keycap} col-start-1 row-start-2`}>
        <ArrowLeft className="size-4" strokeWidth={2.6} />
      </span>
      <span className={`${keycap} col-start-2 row-start-2`}>
        <ArrowDown className="size-4" strokeWidth={2.6} />
      </span>
      <span className={`${keycap} col-start-3 row-start-2`}>
        <ArrowRight className="size-4" strokeWidth={2.6} />
      </span>
    </span>
  );
}
