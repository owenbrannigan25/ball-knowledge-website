import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function ExtraTimePromo() {
  return (
    <section id="extra-time" className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-6 rounded-3xl border border-yellow/25 bg-[#063F2D] p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:p-10">
          <div className="grid h-24 w-24 place-items-center rounded-3xl bg-[#083A2B]">
            <Image src="/assets/extra-time-logo.png" alt="EXTRA TIME logo" width={82} height={82} />
          </div>
          <div>
            <p className="text-sm font-black uppercase text-yellow">Also from Ball Knowledge</p>
            <h2 className="mt-2 font-display text-5xl font-black uppercase leading-none text-cream sm:text-6xl">
              EXTRA TIME
            </h2>
            <p className="mt-4 max-w-3xl text-lg font-bold leading-8 text-cream/78">
              EXTRA TIME is a football party game for mates, group chats, pre-drinks, pubs, and matchdays. Argue,
              bluff, debate, and find out who really knows ball.
            </p>
          </div>
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow px-6 py-4 font-black uppercase text-navy"
            href={siteConfig.extraTimeUrl}
          >
            Explore EXTRA TIME
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
