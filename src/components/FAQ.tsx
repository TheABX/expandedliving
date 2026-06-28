"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";

const faqs = [
  {
    question: "How does an expandable home work?",
    answer:
      "Our homes are transported to your site in a compact form, then expanded on-site into a fully finished living space. Installation is designed to be efficient, with minimal disruption to your property.",
  },
  {
    question: "What can I use an expandable home for?",
    answer:
      "Expanded Living homes are suited to granny flats, guest accommodation, rental income, holiday cabins and lifestyle properties.",
  },
  {
    question: "Are the homes built for Australian conditions?",
    answer:
      "Yes. Our homes are constructed with durable materials selected for Australian climates, with quality finishes designed for long-term performance.",
  },
  {
    question: "How do I get pricing?",
    answer:
      "Submit an enquiry with your location and intended use. Our team will respond with availability, configuration options and indicative pricing.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/[0.06] bg-charcoal py-24 md:py-32">
      <div className="section-container">
        <FadeIn className="mx-auto mb-14 max-w-2xl text-center">
          <p className="section-eyebrow">FAQ</p>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-white md:text-4xl">
            Common questions
          </h2>
        </FadeIn>

        <div className="mx-auto max-w-3xl divide-y divide-white/[0.06]">
          {faqs.map((faq, index) => (
            <FadeIn key={faq.question} delay={index * 0.06}>
              <div className="py-6">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 text-left"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  aria-expanded={openIndex === index}
                >
                  <span className="text-base font-medium text-white md:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 text-gold transition-transform duration-300 ${
                      openIndex === index ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    openIndex === index
                      ? "mt-4 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-12 text-sm leading-relaxed text-white/50 md:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
