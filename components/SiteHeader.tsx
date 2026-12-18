import { Joystick } from "lucide-react";
import Link from "next/link";

type NavLink = { href: string; label: string };

/**
 * Cabecera fija y discreta: el protagonismo es del juego, no de la barra.
 * `search` recibe el buscador, que cambia según la página.
 */
export function SiteHeader({ links, search }: { links: NavLink[]; search?: React.ReactNode }) {
  return (
    <header className="relative z-30 lg:sticky lg:top-0 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 sm:gap-x-8 sm:py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 py-1 text-[var(--text)]">
          {/* La palanca de una máquina arcade */}
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--surface)] text-[var(--glow)] ring-1 ring-[var(--line-strong)] ring-inset"
          >
            <Joystick className="size-5" strokeWidth={2.2} />
          </span>
          <span className="font-marquee text-[15px] whitespace-nowrap sm:text-[19px]">juegosdiarios.gg</span>
        </Link>

        <nav aria-label="Principal" className="flex flex-1 justify-end gap-0.5 sm:justify-start sm:gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center rounded-lg px-2.5 text-[15px] sm:px-3 font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {search ? <div className="w-full lg:w-[280px]">{search}</div> : null}
      </div>
    </header>
  );
}
