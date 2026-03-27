"use client";

import { useState } from "react";
import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";

const faqs = [
  {
    q: "What should I wear to the session?",
    a: "We provide and dress you in a full traditional kimono — no need to bring anything special. We recommend wearing comfortable undergarments and avoiding heavy jewelry. We have kimono for all body types and sizes available at our studio.",
  },
  {
    q: "How far in advance should I book?",
    a: "We recommend booking at least 3–5 days in advance, especially during peak seasons (cherry blossom spring and autumn foliage). For weekends and holidays, booking 1–2 weeks ahead is advised. Last-minute inquiries are welcome — contact us and we'll do our best.",
  },
  {
    q: "What happens if it rains on the day?",
    a: "Light rain often creates beautiful, atmospheric shots! We provide traditional wagasa (paper umbrellas) for a classic aesthetic. In case of heavy rain, we offer free rescheduling or a full refund — your choice. We monitor forecasts 48 hours ahead and proactively reach out.",
  },
  {
    q: "When and how will I receive my photos?",
    a: "Depending on your plan, photos are delivered within 24 hours (Essentials) or the same day by evening (Signature & Prestige). You'll receive a private, password-protected online gallery link via email. Photos are available in full resolution for printing and sharing.",
  },
  {
    q: "Can children participate in the session?",
    a: "Absolutely! We love family sessions and have children's kimono available from ages 3 and up. Our photographers are experienced and patient with young ones, and we always make it a fun, engaging experience for the whole family.",
  },
  {
    q: "Is a deposit required to confirm my booking?",
    a: "Yes, we require a 30% deposit at the time of booking to confirm your session date. The remaining balance is paid on the day of the shoot. We accept PayPal, credit cards, and bank transfer. Full refund if cancelled more than 48 hours in advance.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.6fr] gap-16 md:gap-20 items-start">
        {/* Sticky left */}
        <div className="reveal md:sticky md:top-24">
          <SectionLabel text="FAQ" />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-ink mb-4">
            Common <em className="italic text-red">Questions</em>
          </h2>
          <p className="text-[0.95rem] leading-[1.8] text-ink-soft font-light">
            Can&apos;t find your answer? Reach out via our contact form and we&apos;ll
            respond within a few hours.
          </p>
          <Link
            href="#contact"
            className="inline-block mt-8 bg-ink text-white px-8 py-3.5 text-[0.78rem] tracking-[0.14em] uppercase rounded-sm hover:bg-red transition-all no-underline"
          >
            Contact Us
          </Link>
        </div>

        {/* FAQ accordion */}
        <div className="reveal flex flex-col">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-item border-b border-border ${openIndex === i ? "open" : ""}`}
            >
              <button
                className="w-full flex justify-between items-center py-6 gap-4 bg-transparent border-none cursor-pointer text-left"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <span className="font-cormorant text-[1.1rem] font-medium text-ink leading-snug">
                  {faq.q}
                </span>
                <div
                  className={`faq-toggle w-7 h-7 border border-border rounded-full flex items-center justify-center text-ink-muted flex-shrink-0 transition-all duration-300
                    ${openIndex === i ? "bg-red border-red text-white rotate-45" : ""}`}
                >
                  +
                </div>
              </button>
              <div className="faq-answer">
                <div className="pb-6 text-[0.85rem] leading-relaxed text-ink-soft font-light">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
