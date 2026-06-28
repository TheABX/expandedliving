"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import InstantQuoteButton from "./InstantQuoteButton";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-screen items-end overflow-hidden bg-charcoal-100"
    >
      <div
        className={`absolute inset-0 ${prefersReducedMotion ? "" : "hero-image-enter"}`}
      >
        <motion.div
          className="relative h-full w-full will-change-transform"
          style={prefersReducedMotion ? undefined : { y: imageY }}
        >
          <Image
            src="/images/expanded-home-hero.png"
            alt="Modern expandable home at dusk with warm interior lighting"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/45 to-charcoal/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/20 to-transparent" />

      <div className="relative z-10 w-full pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="section-container">
          <div className="max-w-2xl">
            <h1 className="hero-enter hero-enter-1 text-[2.75rem] font-light leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              Expand Your{" "}
              <span className="font-normal text-gradient-gold">Space.</span>
            </h1>

            <p className="hero-enter hero-enter-2 mt-5 text-lg font-light text-white/90 md:text-xl">
              Premium expandable homes delivered to your site.
            </p>

            <p className="hero-enter hero-enter-3 mt-5 max-w-lg text-sm leading-relaxed text-white/55 md:text-base">
              Modern, transportable homes designed for additional living, rental
              income, guest accommodation and lifestyle properties.
            </p>

            <div className="hero-enter hero-enter-4 mt-9">
              <InstantQuoteButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
