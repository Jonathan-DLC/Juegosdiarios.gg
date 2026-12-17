import Link from "next/link";

type NavLink = { href: string; label: string };

/** Marquesina iluminada en la parte de arriba del mueble. */
export function MarqueeHeader({ links }: { links: NavLink[] }) {
  return (
    <header className="marquee-glow relative z-10 border-b-[10px] border-[var(--cabinet-deep)] bg-[var(--marquee)] text-[var(--cabinet)]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 pt-4 pb-4 sm:px-8 sm:pt-6 sm:pb-5">
        <Link
          href="/"
          className="font-marquee-shade text-[clamp(1.25rem,6vw,3.375rem)] leading-none whitespace-nowrap text-[var(--logo)] hover:text-[var(--molding-deep)]"
        >
          juegosdiarios.gg
        </Link>
        <nav aria-label="Secciones" className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-marquee flex min-h-11 items-center border-[3px] border-[var(--cabinet)] px-3 text-[13px] sm:px-4 sm:text-[15px] text-[var(--cabinet)] transition-colors hover:bg-[var(--cabinet)] hover:text-[var(--marquee)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
