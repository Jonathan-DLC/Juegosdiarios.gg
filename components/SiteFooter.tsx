export function SiteFooter({ gameCount }: { gameCount: number }) {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-4 py-6 text-sm text-[var(--muted)] sm:px-8">
        <p className="m-0">Un juego retro distinto cada día, a medianoche. {gameCount} juegos en la sala.</p>
        <p className="m-0">Usa solo ROMs que tengas derecho a usar.</p>
      </div>
    </footer>
  );
}
