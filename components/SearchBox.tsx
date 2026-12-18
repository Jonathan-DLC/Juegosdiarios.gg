"use client";

import { Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

type SearchBoxProps = {
  /** Controlado desde la sala (portada). */
  value?: string;
  onChange?: (value: string) => void;
  /** Sin control: el formulario que lo envuelve manda ?q= a la portada. */
  name?: string;
};

/** Pulsar "/" en cualquier parte de la página lleva al buscador. */
function useSlashShortcut(input: React.RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      input.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [input]);
}

export function SearchBox({ value, onChange, name }: SearchBoxProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [ownValue, setOwnValue] = useState("");
  const current = value ?? ownValue;
  useSlashShortcut(inputRef);

  function update(next: string) {
    if (onChange) onChange(next);
    else setOwnValue(next);
  }

  return (
    <div className="group flex h-11 items-center gap-2.5 rounded-[10px] bg-[var(--bg-deep)] pr-1.5 pl-3.5 shadow-[inset_0_1px_3px_rgba(0,0,0,.5)] ring-1 ring-[var(--line)] transition-[box-shadow] ring-inset hover:ring-[var(--line-strong)] focus-within:ring-[var(--focus)] focus-within:shadow-[inset_0_1px_3px_rgba(0,0,0,.5),0_0_0_4px_rgba(154,169,214,.14)]">
      <Search
        aria-hidden
        className="size-[17px] shrink-0 text-[var(--muted)] transition-colors group-focus-within:text-[var(--text)]"
      />
      <label htmlFor={id} className="sr-only">
        Buscar un juego
      </label>
      <input
        ref={inputRef}
        id={id}
        type="search"
        name={name}
        value={current}
        onChange={(event) => update(event.target.value)}
        autoComplete="off"
        spellCheck={false}
        placeholder="¿A qué quieres jugar?"
        className="h-full w-full min-w-0 bg-transparent text-[15px] text-[var(--text)] caret-[var(--focus)] outline-none placeholder:text-[var(--muted)] [&::-webkit-search-cancel-button]:appearance-none"
      />

      {current ? (
        <button
          type="button"
          onClick={() => {
            update("");
            inputRef.current?.focus();
          }}
          aria-label="Borrar la búsqueda"
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
        >
          <X aria-hidden className="size-4" />
        </button>
      ) : (
        <kbd
          aria-hidden
          title="Pulsa / para buscar"
          className="keyboard-only mr-1 flex h-6 min-w-6 shrink-0 items-center justify-center rounded-[5px] border border-[var(--line-strong)] bg-[var(--surface)] px-1.5 font-sans text-xs font-medium text-[var(--muted)] shadow-[0_1px_0_var(--line-strong)]"
        >
          /
        </kbd>
      )}
    </div>
  );
}
