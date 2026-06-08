import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import PhoneMockup from "@/components/PhoneMockup";
import ResultCardMockup from "@/components/ResultCardMockup";
import { siteConfig } from "@/lib/siteConfig";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-8 sm:pt-10 lg:pb-16">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative z-10">
          <div className="eyebrow">
            <Sparkles size={15} aria-hidden />
            Beta now playable
          </div>
          <h1 className="display-heading mt-5 max-w-4xl text-[clamp(3.15rem,7vw,4.45rem)]">
            Think you know ball? Prove it.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-bold leading-7 text-muted sm:text-lg">
            Ball Knowledge is a competitive football knowledge game where fans beat the clock, climb divisions,
            complete daily challenges, and prove they are not casuals.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow px-6 py-4 text-base font-black uppercase text-navy shadow-glow transition hover:-translate-y-0.5"
              href={siteConfig.appUrl}
            >
              Try the App
              <ArrowRight size={18} aria-hidden />
            </Link>
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream/5 px-6 py-4 text-base font-black uppercase text-cream transition hover:-translate-y-0.5 hover:bg-cream/10"
              href={siteConfig.betaUrl}
            >
              <ShieldCheck size={18} aria-hidden />
              Join the Beta
            </Link>
          </div>
          <p className="mt-4 max-w-xl text-sm font-bold text-muted">
            No App Store download needed. Open it in your browser and add it to your home screen.
          </p>
        </div>

        <div className="relative mx-auto h-[42rem] w-full max-w-[42rem] sm:h-[45rem] lg:h-[49rem]">
          <div className="absolute left-1/2 top-0 z-20 w-[min(76vw,19rem)] -translate-x-1/2 rotate-[-4deg] sm:w-[21rem] lg:-translate-x-[58%]">
            <PhoneMockup variant="video" className="aspect-[9/18.8]" />
          </div>
          <div className="absolute right-0 top-14 z-10 hidden w-[18rem] rotate-[5deg] sm:block lg:w-[20rem]">
            <PhoneMockup variant="modes" className="aspect-[9/18.8] opacity-95" />
          </div>
          <div className="absolute bottom-2 right-2 z-30 w-[min(83vw,23rem)] sm:right-12">
            <ResultCardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
