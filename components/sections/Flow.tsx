import SectionLabel from "@/components/ui/SectionLabel";

const steps = [
  {
    num: "01",
    icon: "📅",
    title: "Book Online",
    desc: "Choose your plan, select a date, and confirm your booking with a simple form. We respond within 12 hours.",
  },
  {
    num: "02",
    icon: "👘",
    title: "Kimono Dressing",
    desc: "Meet us at our studio near the castle. Our stylists will dress you in a beautiful, authentic kimono.",
  },
  {
    num: "03",
    icon: "📸",
    title: "Your Photo Session",
    desc: "Your photographer guides you through stunning locations around the castle grounds — completely relaxed and fun.",
  },
  {
    num: "04",
    icon: "🖼️",
    title: "Receive Your Photos",
    desc: "Professionally edited images delivered to your private gallery. Download and share with the world.",
  },
];

export default function Flow() {
  return (
    <section id="flow" className="py-24 px-6 bg-paper">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <SectionLabel text="How It Works" className="justify-center" />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-ink mb-4">
            From Booking to <em className="italic text-red">Memories</em>
          </h2>
          <p className="text-[0.95rem] leading-[1.8] text-ink-soft font-light max-w-[540px] mx-auto">
            A seamless, stress-free experience from start to finish.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {/* Connector line */}
          <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-px bg-border" />

          {steps.map((step) => (
            <div
              key={step.num}
              className="flow-step reveal flex flex-col items-center text-center px-4 relative"
            >
              <div className="flow-num w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center font-cormorant text-lg font-medium text-ink mb-6 relative z-10 transition-all">
                {step.num}
              </div>
              <div className="text-2xl mb-3">{step.icon}</div>
              <div className="font-cormorant text-lg font-medium text-ink mb-2">
                {step.title}
              </div>
              <div className="text-[0.78rem] text-ink-muted leading-relaxed font-light">
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
