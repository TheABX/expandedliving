"use client";

import { FormEvent, useState } from "react";
import CTAButton from "./CTAButton";
import FadeIn from "./FadeIn";

const intendedUses = [
  "Granny flat",
  "Rental income",
  "Guest accommodation",
  "Holiday cabin",
  "Lifestyle property",
  "Other",
];

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyles =
    "w-full border border-charcoal/[0.1] bg-white px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/35 transition-colors duration-300 focus:border-gold-dark/50 focus:outline-none focus:ring-1 focus:ring-gold-dark/20";

  const labelStyles =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/50";

  return (
    <section id="enquire" className="bg-cream py-24 text-charcoal md:py-32">
      <div className="section-container">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-light uppercase tracking-[0.08em] md:text-4xl">
            Enquire about availability
          </h2>
          <div className="mx-auto mt-5 h-px w-full max-w-xs bg-gold-dark/40" />
          <p className="mt-6 text-base text-charcoal/60">
            Tell us about your property and intended use. Our team will respond
            with availability and pricing details.
          </p>
        </FadeIn>

        <FadeIn className="mx-auto mt-12 max-w-2xl" delay={0.12}>
          {submitted ? (
            <div className="border border-gold-dark/25 bg-gold-muted px-8 py-12 text-center">
              <p className="text-lg font-medium text-gold-dark">
                Thank you for your enquiry.
              </p>
              <p className="mt-2 text-sm text-charcoal/60">
                We&apos;ll be in touch shortly with availability and pricing.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-charcoal/[0.08] bg-white/60 p-8 shadow-premium md:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelStyles}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your full name"
                    className={inputStyles}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelStyles}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="0400 000 000"
                    className={inputStyles}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelStyles}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="you@email.com"
                    className={inputStyles}
                  />
                </div>
                <div>
                  <label htmlFor="location" className={labelStyles}>
                    Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    placeholder="Suburb, State"
                    className={inputStyles}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="intendedUse" className={labelStyles}>
                    Intended use
                  </label>
                  <select
                    id="intendedUse"
                    name="intendedUse"
                    required
                    className={`${inputStyles} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 24 24%27 stroke=%27%23a88b4a%27%3E%3Cpath stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27M19.5 8.25l-7.5 7.5-7.5-7.5%27/%3E%3C/svg%3E')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat`}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select intended use
                    </option>
                    {intendedUses.map((use) => (
                      <option key={use} value={use}>
                        {use}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelStyles}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your property and requirements..."
                    className={`${inputStyles} resize-none`}
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <CTAButton type="submit">Request Pricing</CTAButton>
              </div>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
