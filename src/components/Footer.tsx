import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

const footerLinks = [
  { label: "Play Beta", href: siteConfig.appUrl },
  { label: "EXTRA TIME", href: siteConfig.extraTimeUrl },
  { label: "TikTok", href: siteConfig.socials.tiktok },
  { label: "Instagram", href: siteConfig.socials.instagram },
  { label: "YouTube", href: siteConfig.socials.youtube },
  { label: "X", href: siteConfig.socials.x },
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" }
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-10">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/icons/ball-knowledge-icon-192.png" alt="" width={42} height={42} className="rounded-xl" />
            <div>
              <p className="font-display text-lg font-black uppercase text-cream">{siteConfig.appName}</p>
              <p className="text-sm font-bold text-muted">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-bold text-muted">
            © {new Date().getFullYear()} Ball Knowledge
          </p>
        </div>
        <nav className="flex max-w-xl flex-wrap gap-3 text-sm font-black text-cream" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link className="rounded-full border border-line px-4 py-2 transition hover:bg-cream/8" href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
          <a className="rounded-full border border-line px-4 py-2 transition hover:bg-cream/8" href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
        </nav>
      </div>
    </footer>
  );
}
