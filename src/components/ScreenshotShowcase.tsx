import PhoneMockup from "@/components/PhoneMockup";
import { previewCards } from "@/lib/siteContent";

export default function ScreenshotShowcase() {
  return (
    <section className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">App preview</span>
          <h2 className="section-title mt-5">Built mobile-first for quick rounds.</h2>
          <p className="mt-5 text-lg font-bold leading-8 text-muted">
            Real beta footage plus polished preview cards showing the screens fans will hit first.
          </p>
        </div>
        <div className="mt-10 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewCards.map((card) => (
            <article className="min-w-0 rounded-3xl border border-line bg-card/76 p-3" key={card.title}>
              <PhoneMockup variant={card.variant} className="aspect-[9/18.8]" />
              <div className="p-3">
                <p className="text-xs font-black uppercase text-yellow">{card.label}</p>
                <h3 className="mt-1 text-xl font-black text-cream">{card.title}</h3>
                <p className="mt-2 text-sm font-bold leading-6 text-muted">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
