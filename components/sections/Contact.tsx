"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

const contactInfo = [
  { icon: "📍", label: "Studio Location", value: "68 Honmachi, Himeji, Hyōgo 670-0012" },
  { icon: "🕐", label: "Operating Hours", value: "Daily 6:30 AM – 6:00 PM" },
  { icon: "📧", label: "Email", value: "hello@himejiphoto.jp" },
  { icon: "💬", label: "WhatsApp / LINE", value: "+81 79 200 XXXX" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-paper">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.4fr] gap-16 md:gap-20 items-start">
        {/* Info column */}
        <div className="reveal">
          <SectionLabel text="Get in Touch" />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-ink mb-4">
            Book Your <em className="italic text-red">Session</em>
          </h2>
          <p className="text-[0.95rem] leading-[1.8] text-ink-soft font-light mb-10">
            Fill out the form and we&apos;ll get back to you within 12 hours with
            availability and confirmation details.
          </p>
          {contactInfo.map((info) => (
            <div key={info.label} className="flex gap-4 items-start mb-6">
              <div className="text-xl text-red flex-shrink-0 mt-0.5">{info.icon}</div>
              <div>
                <div className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted mb-0.5">
                  {info.label}
                </div>
                <div className="text-[0.88rem] text-ink">{info.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form column */}
        <div className="reveal">
          {!submitted ? (
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              {/* Name row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                    First Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Emily"
                    required
                    className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Johnson"
                    required
                    className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="emily@example.com"
                  required
                  className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors"
                />
              </div>

              {/* Date + Guests */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                    Number of Guests
                  </label>
                  <select className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors appearance-none">
                    <option>1 guest</option>
                    <option>2 guests</option>
                    <option>3 guests</option>
                    <option>4+ guests</option>
                  </select>
                </div>
              </div>

              {/* Package */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                  Package *
                </label>
                <select
                  required
                  className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors appearance-none"
                >
                  <option value="">Select a package...</option>
                  <option>Essentials — ¥9,800</option>
                  <option>Signature — ¥18,500</option>
                  <option>Prestige — ¥32,000</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted">
                  Message / Special Requests
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about any special requests, anniversaries, or anything we should know..."
                  className="px-4 py-3.5 border border-border rounded-sm bg-white font-inherit text-[0.88rem] text-ink focus:outline-none focus:border-ink transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="bg-ink text-white px-8 py-4 text-[0.8rem] tracking-[0.14em] uppercase rounded-sm hover:bg-red transition-colors cursor-pointer border-none font-inherit"
              >
                Send Booking Request →
              </button>
              <p className="text-[0.72rem] text-ink-muted">
                We respond within 12 hours. No spam, ever.
              </p>
            </form>
          ) : (
            <div className="p-8 bg-red-pale border-l-[3px] border-red rounded-sm">
              <div className="font-cormorant text-2xl font-medium text-ink mb-2">
                🌸 Thank you!
              </div>
              <p className="text-[0.88rem] text-ink-soft leading-relaxed">
                Your booking request has been received. We&apos;ll be in touch within
                12 hours to confirm your session details.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
