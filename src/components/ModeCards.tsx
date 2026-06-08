import { modeCards } from "@/lib/siteContent";

const accentClasses = {
  yellow: "border-yellow/35 bg-yellow/12 text-yellow",
  teal: "border-teal/35 bg-teal/12 text-teal",
  pitch: "border-pitch/35 bg-pitch/12 text-pitch",
  coral: "border-coral/35 bg-coral/12 text-coral",
  cream: "border-cream/25 bg-cream/10 text-cream"
} as const;

export default function ModeCards() {
  return (
    <section id="modes" className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">Modes</span>
          <h2 className="section-title mt-5">Not another generic quiz app.</h2>
          <p className="mt-5 text-lg font-bold leading-8 text-muted">
            A football knowledge test under pressure, with modes built for memory, opinions, debates, and fast scores.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modeCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                className="group relative overflow-hidden rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-cream/25"
                key={card.title}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className={`rounded-full border px-3 py-1 text-xs font-black uppercase ${accentClasses[card.accent]}`}>
                    {card.tag}
                  </div>
                  <div className={`grid h-11 w-11 place-items-center rounded-full border ${accentClasses[card.accent]}`}>
                    <Icon size={22} aria-hidden />
                  </div>
                </div>
                <h3 className="mt-8 font-display text-3xl font-black uppercase leading-none text-cream">
                  {card.title}
                </h3>
                <p className="mt-4 min-h-24 text-base font-bold leading-7 text-muted">{card.description}</p>
                <span className="mt-5 inline-flex rounded-full border border-line px-3 py-1 text-xs font-black uppercase text-cream/80">
                  {card.status}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
