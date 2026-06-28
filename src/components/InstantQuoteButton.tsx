"use client";

import CTAButton from "./CTAButton";
import { useQuote } from "./QuoteProvider";

interface InstantQuoteButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export default function InstantQuoteButton({
  variant = "primary",
  className = "",
}: InstantQuoteButtonProps) {
  const { openQuote } = useQuote();

  return (
    <CTAButton variant={variant} className={className} onClick={openQuote}>
      Get an Instant Quote
    </CTAButton>
  );
}
