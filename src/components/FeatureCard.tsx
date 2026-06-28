"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  index: number;
  light?: boolean;
}

export default function FeatureCard({
  title,
  description,
  icon,
  index,
  light = false,
}: FeatureCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const className = `flex flex-col items-center px-4 py-6 text-center ${
    light ? "text-charcoal" : "text-white"
  }`;

  const content = (
    <>
      <div className="mb-5 flex h-12 w-12 items-center justify-center text-gold-dark">
        {icon}
      </div>
      <h3
        className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${
          light ? "text-charcoal" : "text-white"
        }`}
      >
        {title}
      </h3>
      <p
        className={`max-w-[220px] text-sm leading-relaxed ${
          light ? "text-charcoal/60" : "text-white/50"
        }`}
      >
        {description}
      </p>
    </>
  );

  if (prefersReducedMotion || !mounted) {
    return <div className={className}>{content}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {content}
    </motion.div>
  );
}
