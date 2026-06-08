import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { socialLinks } from "@/lib/siteContent";

export default function SocialContact() {
  return (
    <section className="py-12 sm:py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="eyebrow">Follow the build</span>
          <h2 className="section-title mt-5">Play daily. Send us your worst score.</h2>
          <p className="mt-5 text-lg font-bold leading-8 text-muted">
            Follow the build, play daily challenges, and shout when a question exposes you.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <Link
                className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 font-black text-cream transition hover:-translate-y-1"
                href={siteConfig.socials[social.key]}
                key={social.key}
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-teal/12 text-teal">
                  <Icon size={22} aria-hidden />
                </span>
                {social.label}
              </Link>
            );
          })}
          <a
            className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 font-black text-cream transition hover:-translate-y-1 sm:col-span-2"
            href={`mailto:${siteConfig.contactEmail}`}
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-yellow/12 text-yellow">
              <Mail size={22} aria-hidden />
            </span>
            {siteConfig.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
