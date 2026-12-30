export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-crimson to-[#e23b4a] px-6 py-3.5 font-semibold text-white shadow-lg shadow-crimson/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-crimson/40 active:translate-y-0";

export const btnGold =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-[#ffd24d] px-6 py-3.5 font-semibold text-crimson-deep shadow-lg shadow-gold/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl";

export const btnGhost =
  "glass inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-crimson-deep transition duration-300 hover:-translate-y-0.5 hover:bg-white/80";

export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-deep shadow-lg shadow-crimson/30 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-1/2 w-1/2 text-gold" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8 6.2 20.1l1.5-6.5-5-4.4 6.6-.6z" />
      </svg>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-crimson/15 bg-white/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-crimson backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-black tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">{desc}</p>}
    </div>
  );
}
