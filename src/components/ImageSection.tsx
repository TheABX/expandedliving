"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import CTAButton from "./CTAButton";
import FadeIn from "./FadeIn";

interface ImageSectionProps {
  id?: string;
  imageSrc: string;
  imageAlt: string;
  heading: string;
  copy: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function ImageSection({
  id,
  imageSrc,
  imageAlt,
  heading,
  copy,
  ctaLabel,
  ctaHref,
}: ImageSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} id={id} className="relative overflow-hidden bg-charcoal">
      <div className="grid md:min-h-[88vh] md:grid-cols-2">
        <FadeIn className="flex flex-col justify-center px-6 py-20 md:px-12 lg:px-20 lg:py-28">
          <h2 className="text-3xl font-light leading-tight tracking-tight text-white md:text-[2.75rem]">
            {heading.includes(". ") ? (
              <>
                {heading.split(". ")[0]}.{" "}
                <span className="text-gradient-gold">
                  {heading.split(". ").slice(1).join(". ")}
                </span>
              </>
            ) : (
              heading
            )}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/55 md:text-lg">
            {copy}
          </p>
          {ctaLabel && ctaHref && (
            <div className="mt-10">
              <CTAButton href={ctaHref} variant="ghost">
                {ctaLabel}
              </CTAButton>
            </div>
          )}
        </FadeIn>

        <div className="relative min-h-[50vh] md:min-h-0">
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={prefersReducedMotion ? undefined : { y: imageY }}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}
