import { challengeStripItems } from "@/lib/siteContent";

export default function ChallengeStrip() {
  return (
    <section aria-label="Ball Knowledge challenge highlights" className="border-y border-line bg-card/55 py-4">
      <div className="section-shell flex flex-wrap items-center justify-center gap-2">
        {challengeStripItems.map((item, index) => (
          <div
            className="rounded-full border border-line bg-cream/5 px-4 py-2 text-center text-xs font-black uppercase text-cream sm:text-sm"
            key={item}
          >
            {index + 1 < 10 ? `0${index + 1}` : index + 1} / {item}
          </div>
        ))}
      </div>
    </section>
  );
}
