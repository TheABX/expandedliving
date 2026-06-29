"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface CTAButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
  className?: string;
}

export default function CTAButton({
  href,
  onClick,
  children,
  variant = "primary",
  type = "button",
  className = "",
}: CTAButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300";

  const variantStyles = {
    primary: "bg-gold text-charcoal hover:bg-gold-light",
    secondary:
      "border border-gold/40 bg-gold/10 text-gold hover:border-gold hover:bg-gold/20",
    ghost:
      "border border-gold/50 bg-transparent text-white hover:border-gold hover:text-gold",
  };

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { y: 0 },
        transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
      };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <svg
        className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
        />
      </svg>
      {!prefersReducedMotion && variant === "primary" && (
        <span className="absolute inset-0 opacity-0 shadow-gold transition-opacity duration-300 group-hover:opacity-100" />
      )}
    </>
  );

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    const isSpecialLink =
      href.startsWith("mailto:") || href.startsWith("tel:");

    if (isSpecialLink) {
      return (
        <motion.div {...motionProps} className="inline-block">
          <a href={href} className={combinedClassName}>
            {content}
          </a>
        </motion.div>
      );
    }

    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={href} className={combinedClassName}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={combinedClassName}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
