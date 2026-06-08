import { audienceItems } from "@/lib/siteContent";

export default function WhatItDoes() {
  return (
    <section className="py-12 sm:py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div>
          <span className="eyebrow">What it does</span>
          <h2 className="section-title mt-5">Football knowledge, under pressure.</h2>
        </div>
        <div className="rounded-2xl border border-line bg-card/72 p-5 sm:p-7">
          <p className="text-xl font-black leading-8 text-cream sm:text-2xl">
            Pick a mode, answer fast, track your score, and see whether your ball knowledge survives the pressure.
          </p>
          <div className="mt-6 grid gap-3">
            {audienceItems.map((item) => (
              <div className="rounded-xl border border-line bg-cream/[0.04] p-4 font-bold text-muted" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
