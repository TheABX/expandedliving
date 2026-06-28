"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import InstantQuoteButton from "./InstantQuoteButton";
import LogoMark from "./LogoMark";

const navLinks = [
  { label: "Homes", href: "#homes" },
  { label: "Uses", href: "#uses" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`header-enter fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-charcoal/92 backdrop-blur-md"
          : "bg-gradient-to-b from-charcoal/70 to-transparent"
      }`}
    >
      <div className="section-container flex h-[72px] items-center justify-between md:h-20">
        <Link href="#" className="group flex items-center gap-3">
          <LogoMark className="h-7 w-7 text-gold transition-colors group-hover:text-gold-light" />
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">
              Expanded Living
            </span>
            <span className="hidden text-[9px] font-medium uppercase tracking-[0.22em] text-white/45 sm:block">
              Expandable & Transportable Homes
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/65 transition-colors duration-300 hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <InstantQuoteButton />
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border border-white/10 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`block h-px w-5 bg-white transition-transform duration-300 ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-white transition-opacity duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-white transition-transform duration-300 ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-white/[0.06] bg-charcoal/95 backdrop-blur-md lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="section-container flex flex-col gap-5 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-widest text-white/75 transition-colors hover:text-gold"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <InstantQuoteButton />
          </div>
        </nav>
      )}
    </header>
  );
}
