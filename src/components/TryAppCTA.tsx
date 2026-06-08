import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function TryAppCTA() {
  return (
    <section className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="rounded-3xl border border-yellow/25 bg-yellow p-6 text-navy shadow-glow sm:p-9 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase">Playable beta</p>
              <h2 className="mt-3 font-display text-[clamp(2.7rem,10vw,5.8rem)] font-black uppercase leading-none">
                Ready to prove your ball knowledge?
              </h2>
              <p className="mt-5 max-w-3xl text-lg font-black leading-8 text-navy/76">
                Play the beta, test your football memory, and help shape the competitive football knowledge game built
                for real fans.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-4 font-black uppercase text-cream"
                href={siteConfig.appUrl}
              >
                Play the Beta
                <ArrowRight size={18} aria-hidden />
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-white/25 px-6 py-4 font-black uppercase text-navy"
                href={siteConfig.betaUrl}
              >
                <ShieldCheck size={18} aria-hidden />
                Join the Beta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
