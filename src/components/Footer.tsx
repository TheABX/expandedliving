import Link from "next/link";
import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-charcoal">
      <div className="section-container py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-gold/20">
          <div className="flex items-start gap-3 md:pr-10">
            <LogoMark className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Expanded Living
              </p>
              <p className="mt-1 text-xs text-white/45">
                Expandable & Transportable Homes
              </p>
            </div>
          </div>

          <div className="md:px-10">
            <p className="text-xs leading-relaxed text-white/50">
              More space. More freedom. More living.
            </p>
          </div>

          <div className="md:pl-10">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              Contact
            </p>
            <ul className="space-y-2 text-sm text-white/55">
              <li>
                <a
                  href="tel:+61000000000"
                  className="transition-colors hover:text-gold"
                >
                  +61 (0) 000 000 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@expandedliving.com.au"
                  className="transition-colors hover:text-gold"
                >
                  hello@expandedliving.com.au
                </a>
              </li>
              <li>Australia Wide</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-[11px] text-white/35">
            &copy; {new Date().getFullYear()} Expanded Living. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            {[
              { label: "Homes", href: "#homes" },
              { label: "Uses", href: "#uses" },
              { label: "Gallery", href: "#gallery" },
              { label: "About", href: "#about" },
              { label: "FAQ", href: "#faq" },
              { label: "Enquire", href: "#enquire" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-wider text-white/35 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
