"use client";

import CTAButton from "./CTAButton";

interface EnquireNowButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export default function EnquireNowButton({
  variant = "primary",
  className = "",
}: EnquireNowButtonProps) {
  return (
    <CTAButton
      href="mailto:hello@expandedliving.com.au"
      variant={variant}
      className={className}
    >
      Enquire Now
    </CTAButton>
  );
}
