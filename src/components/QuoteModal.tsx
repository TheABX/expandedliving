"use client";

import { FormEvent, useEffect, useState } from "react";
import CTAButton from "./CTAButton";
import {
  formatAudPrice,
  getTasmaniaLocality,
  isTasmaniaPostcode,
  normalizePostcode,
  TASMANIA_ESTIMATED_PRICE,
} from "@/data/tasmaniaPostcodes";

type Step = "postcode" | "email" | "result";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [step, setStep] = useState<Step>("postcode");
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [postcodeError, setPostcodeError] = useState("");
  const [emailError, setEmailError] = useState("");

  const isTasmania = isTasmaniaPostcode(postcode);
  const locality = getTasmaniaLocality(postcode);

  useEffect(() => {
    if (!isOpen) {
      setStep("postcode");
      setPostcode("");
      setEmail("");
      setPostcodeError("");
      setEmailError("");
    }
  }, [isOpen]);

  const handlePostcodeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = normalizePostcode(postcode);

    if (!/^\d{4}$/.test(normalized)) {
      setPostcodeError("Please enter a valid 4-digit postcode.");
      return;
    }

    setPostcode(normalized);
    setPostcodeError("");
    setStep("email");
  };

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");
    setStep("result");
  };

  const handleSeeMore = () => {
    onClose();
    window.setTimeout(() => {
      document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  if (!isOpen) return null;

  const inputStyles =
    "w-full border border-white/10 bg-charcoal-50 px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors duration-300 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20";

  const labelStyles =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close quote modal"
      />

      <div className="relative w-full max-w-md border border-white/10 bg-charcoal shadow-premium">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-white/10 text-white/60 transition-colors hover:border-gold/40 hover:text-gold"
          aria-label="Close"
        >
          ×
        </button>

        <div className="border-b border-white/[0.06] px-8 pb-6 pt-8">
          <p className="section-eyebrow">Instant quote</p>
          <h2
            id="quote-modal-title"
            className="mt-2 text-2xl font-light tracking-tight text-white"
          >
            {step === "postcode" && "Enter your postcode"}
            {step === "email" && "Where should we send it?"}
            {step === "result" &&
              (isTasmania ? "Your estimated price" : "Service area")}
          </h2>
          <p className="mt-2 text-sm text-white/50">
            {step === "postcode" &&
              "Check availability and pricing for your area."}
            {step === "email" &&
              "We’ll send your quote details straight to your inbox."}
            {step === "result" &&
              isTasmania &&
              locality &&
              `Pricing for ${locality}, TAS ${postcode}.`}
            {step === "result" &&
              isTasmania &&
              !locality &&
              `Pricing for TAS ${postcode}.`}
          </p>
        </div>

        <div className="px-8 py-8">
          {step === "postcode" && (
            <form onSubmit={handlePostcodeSubmit} className="space-y-5">
              <div>
                <label htmlFor="quote-postcode" className={labelStyles}>
                  Postcode
                </label>
                <input
                  id="quote-postcode"
                  name="postcode"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  autoFocus
                  placeholder="e.g. 7000"
                  value={postcode}
                  onChange={(event) => {
                    setPostcode(
                      event.target.value.replace(/\D/g, "").slice(0, 4)
                    );
                    setPostcodeError("");
                  }}
                  className={inputStyles}
                />
                {postcodeError && (
                  <p className="mt-2 text-sm text-red-400">{postcodeError}</p>
                )}
              </div>
              <div className="w-full">
                <CTAButton type="submit" className="w-full justify-center">
                  Continue
                </CTAButton>
              </div>
            </form>
          )}

          {step === "email" && (
            <form onSubmit={handleEmailSubmit} className="space-y-5">
              <div>
                <label htmlFor="quote-email" className={labelStyles}>
                  Email address
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoFocus
                  placeholder="you@email.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailError("");
                  }}
                  className={inputStyles}
                />
                {emailError && (
                  <p className="mt-2 text-sm text-red-400">{emailError}</p>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep("postcode")}
                  className="flex-1 border border-white/15 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  Back
                </button>
                <div className="flex-1">
                  <CTAButton type="submit" className="w-full justify-center">
                    Get Quote
                  </CTAButton>
                </div>
              </div>
            </form>
          )}

          {step === "result" && isTasmania && (
            <div className="space-y-6 text-center">
              <div className="border border-gold/20 bg-gold-muted px-6 py-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Estimated price
                </p>
                <p className="mt-3 text-4xl font-light text-white">
                  {formatAudPrice(TASMANIA_ESTIMATED_PRICE)}
                </p>
                <p className="mt-2 text-sm text-white/55">Delivered</p>
              </div>
              <p className="text-sm leading-relaxed text-white/50">
                Your quote has been prepared for{" "}
                <span className="text-white/80">{email}</span>. This estimate
                includes delivery to your Tasmania location.
              </p>
              <div className="flex flex-col gap-3">
                <CTAButton onClick={handleSeeMore}>See More</CTAButton>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-gold"
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {step === "result" && !isTasmania && (
            <div className="space-y-6 text-center">
              <div className="border border-white/10 bg-charcoal-50/60 px-6 py-8">
                <p className="text-lg font-medium text-white">
                  We&apos;re not currently serving your area
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Expanded Living is currently available in Tasmania only.
                  Postcode {postcode} is outside our service area.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-gold"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
