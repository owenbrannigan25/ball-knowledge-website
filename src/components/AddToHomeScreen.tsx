import Link from "next/link";
import { Smartphone } from "lucide-react";
import { installSteps } from "@/lib/siteContent";
import { siteConfig } from "@/lib/siteConfig";

export default function AddToHomeScreen() {
  return (
    <section id="add-to-home-screen" className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="pitch-card rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="eyebrow">No App Store needed</span>
              <h2 className="section-title mt-5">Use it like an app.</h2>
              <p className="mt-5 text-lg font-bold leading-8 text-muted">
                Ball Knowledge is a web app experience. Open it in the browser, add it to your home screen, and launch
                it like a normal app.
              </p>
              <Link
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-yellow px-6 py-4 font-black uppercase text-navy"
                href={siteConfig.appUrl}
              >
                <Smartphone size={18} aria-hidden />
                Try the App
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["iPhone", installSteps.iphone],
                ["Android", installSteps.android]
              ].map(([label, steps]) => (
                <article className="rounded-2xl border border-line bg-ink/62 p-5" key={label as string}>
                  <h3 className="font-display text-3xl font-black uppercase text-cream">{label as string}</h3>
                  <ol className="mt-5 grid gap-3">
                    {(steps as string[]).map((step, index) => (
                      <li className="flex gap-3 font-bold leading-6 text-muted" key={step}>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-yellow text-sm font-black text-navy">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
