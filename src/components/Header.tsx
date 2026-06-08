"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Play, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/siteContent";
import { siteConfig } from "@/lib/siteConfig";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/84 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <Link className="flex min-w-0 items-center gap-3" href="#main" aria-label="Ball Knowledge home">
          <Image
            src="/icons/ball-knowledge-icon-192.png"
            alt=""
            width={38}
            height={38}
            className="rounded-xl"
            priority
          />
          <span className="font-display text-base font-black uppercase leading-none text-cream sm:text-lg">
            Ball Knowledge
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-bold text-muted lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} className="transition hover:text-cream" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            className="hidden items-center gap-2 rounded-full bg-yellow px-4 py-2 text-sm font-black uppercase text-navy shadow-glow transition hover:-translate-y-0.5 sm:inline-flex"
            href={siteConfig.appUrl}
          >
            <Play size={16} aria-hidden />
            Play Beta
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream lg:hidden"
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav className="border-t border-line bg-ink px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-md gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className="rounded-xl border border-line bg-card px-4 py-3 font-bold text-cream"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-yellow px-4 py-3 font-black uppercase text-navy"
              href={siteConfig.appUrl}
              onClick={() => setIsOpen(false)}
            >
              <Play size={17} aria-hidden />
              Play Beta
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
