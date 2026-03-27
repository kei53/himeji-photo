import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";

const plans = [
  {
    icon: "🌿",
    name: "Essentials",
    sub: "Perfect for solo travelers",
    price: "9,800",
    duration: "60-minute session",
    features: [
      "Kimono dressing & styling",
      "60-minute guided session",
      "15 edited digital photos",
      "Online gallery delivery (24h)",
      "1 shooting location",
      "English-speaking photographer",
    ],
    featured: false,
    badge: null,
    btnLabel: "Book Essentials",
  },
  {
    icon: "🏯",
    name: "Signature",
    sub: "Best for couples & duos",
    price: "18,500",
    duration: "2-hour premium session",
    features: [
      "Full kimono + accessories styling",
      "2-hour cinematic session",
      "40 edited digital photos",
      "Same-day gallery delivery",
      "3 shooting locations",
      "Drone aerial shots (weather permitting)",
      "1 printed 8×10 photo included",
    ],
    featured: true,
    badge: "Most Popular",
    btnLabel: "Book Signature",
  },
  {
    icon: "✨",
    name: "Prestige",
    sub: "Ideal for families & groups",
    price: "32,000",
    duration: "Half-day (4 hours)",
    features: [
      "Luxury kimono for up to 4 guests",
      "4-hour immersive session",
      "80+ edited digital photos",
      "Priority same-day delivery",
      "Sunrise / golden hour access",
      "Video highlights reel (1 min)",
      "Printed photo book included",
      "Complimentary green tea ceremony",
    ],
    featured: false,
    badge: null,
    btnLabel: "Book Prestige",
  },
];

export default function Plans() {
  return (
    <section id="plans" className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <SectionLabel text="Pricing Plans" className="justify-center" />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-ink mb-4">
            Choose Your <em className="italic text-red">Experience</em>
          </h2>
          <p className="text-[0.95rem] leading-[1.8] text-ink-soft font-light max-w-[540px] mx-auto">
            Every package includes kimono dressing, professional direction, and
            digital delivery. No hidden fees.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`plan-card reveal relative rounded-sm p-10 border
                ${plan.featured
                  ? "bg-ink border-ink"
                  : "bg-white border-border"
                }`}
            >
              {plan.badge && (
                <div className="absolute top-0 right-6 bg-red text-white text-[0.62rem] tracking-[0.14em] uppercase px-3 py-1.5 rounded-b-sm">
                  {plan.badge}
                </div>
              )}
              <div className="text-2xl mb-5">{plan.icon}</div>
              <div className={`font-cormorant text-2xl font-medium mb-1 ${plan.featured ? "text-white" : "text-ink"}`}>
                {plan.name}
              </div>
              <div className={`text-[0.75rem] tracking-wide mb-6 ${plan.featured ? "text-white/50" : "text-ink-muted"}`}>
                {plan.sub}
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className={`text-base font-light ${plan.featured ? "text-white/60" : "text-ink-soft"}`}>¥</span>
                <span className={`font-cormorant text-5xl font-medium leading-none ${plan.featured ? "text-white" : "text-ink"}`}>
                  {plan.price}
                </span>
              </div>
              <div className={`text-[0.72rem] tracking-[0.1em] uppercase mb-8 ${plan.featured ? "text-gold" : "text-red"}`}>
                {plan.duration}
              </div>

              <div className={`h-px mb-7 ${plan.featured ? "bg-white/12" : "bg-border"}`} />

              <ul className="flex flex-col gap-3.5 mb-8">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-3 text-[0.83rem] leading-snug
                      ${plan.featured ? "text-white/75" : "text-ink-soft"}`}
                  >
                    <span className={`mt-px flex-shrink-0 ${plan.featured ? "text-gold" : "text-red"}`}>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`block text-center py-3.5 text-[0.75rem] tracking-[0.14em] uppercase rounded-sm transition-all no-underline border
                  ${plan.featured
                    ? "bg-red border-red text-white hover:bg-red-deep hover:border-red-deep"
                    : "border-ink text-ink hover:bg-ink hover:text-white"
                  }`}
              >
                {plan.btnLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
