import { howItWorksSteps } from "@/lib/siteContent";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title mt-5">Open. Pick. Play. Share.</h2>
          <p className="mt-5 text-lg font-bold leading-8 text-muted">
            No long setup. Open the beta, play a round, then add it to your home screen.
          </p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article className="rounded-2xl border border-line bg-card/80 p-5" key={step.title}>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-4xl font-black text-yellow">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-teal/12 text-teal">
                    <Icon size={22} aria-hidden />
                  </div>
                </div>
                <h3 className="mt-8 text-xl font-black text-cream">{step.title}</h3>
                <p className="mt-3 font-bold leading-7 text-muted">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
