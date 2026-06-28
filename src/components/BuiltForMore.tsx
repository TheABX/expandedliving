"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import FadeIn from "./FadeIn";

const interiorImages = [
  {
    src: "/images/interior-living.png",
    alt: "Open-plan living area with premium finishes",
    label: "Living",
  },
  {
    src: "/images/interior-kitchen.png",
    alt: "Modern kitchen with quality cabinetry",
    label: "Kitchen",
  },
  {
    src: "/images/interior-bedroom.png",
    alt: "Comfortable bedroom with refined detailing",
    label: "Bedroom",
  },
];

const bulletPoints = [
  "Ideal for granny flats, rentals and holiday cabins",
  "Transportable and designed for efficient installation",
  "Built with durable materials",
  "A more affordable alternative to traditional builds",
];

export default function BuiltForMore() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="homes" className="bg-cream py-24 text-charcoal md:py-32">
      <div className="section-container">
        <FadeIn className="max-w-2xl">
          <p className="section-eyebrow-dark">Built for more</p>
          <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight md:text-[2.75rem]">
            A smarter way to create more living space
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/70 md:text-lg">
            Expanded Living homes arrive transportable and expand on-site into
            fully finished living spaces. Designed for Australian conditions,
            they offer a practical path to extra accommodation without the
            complexity of a conventional build.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {interiorImages.map((image, index) => (
            <FadeIn key={image.src} delay={index * 0.1}>
              <div className="group relative aspect-[4/5] overflow-hidden premium-border-light shadow-premium">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {image.label}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-14" delay={0.15}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {bulletPoints.map((point, index) => (
              <motion.li
                key={point}
                className="flex items-start gap-3 border border-charcoal/[0.08] bg-white/50 px-5 py-4"
                initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  delay: index * 0.07,
                  duration: 0.5,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <span className="mt-2 h-1 w-1 shrink-0 bg-gold-dark" />
                <span className="text-sm leading-relaxed text-charcoal/75 md:text-[15px]">
                  {point}
                </span>
              </motion.li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
