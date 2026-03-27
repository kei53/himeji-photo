import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

const features = [
  {
    title: "Kimono Included",
    desc: "Full traditional dress styling by our team",
  },
  {
    title: "Expert Editing",
    desc: "Professional retouching, same-day delivery",
  },
  {
    title: "Private Sessions",
    desc: "No crowds, fully guided by your photographer",
  },
  {
    title: "All Skill Levels",
    desc: "No experience needed — we guide every pose",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-20 items-center">
        {/* Image column */}
        <div className="reveal relative">
          <div className="relative w-full aspect-[3/4]">
            <Image
              src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80&auto=format"
              alt="Photographer at Himeji"
              fill
              className="object-cover rounded-sm"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Accent image */}
          <div className="hidden md:block absolute w-[55%] aspect-square bottom-[-2rem] right-[-2rem] border-[6px] border-white shadow-[0_16px_48px_rgba(0,0,0,0.12)] rounded-sm overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=400&q=80&auto=format"
              alt="Traditional kimono"
              fill
              className="object-cover"
              sizes="25vw"
            />
          </div>
          {/* Tag */}
          <div className="absolute top-6 -left-0 md:-left-6 bg-red text-white text-[0.68rem] tracking-[0.15em] uppercase px-4 py-2">
            Est. 2019 · Himeji
          </div>
        </div>

        {/* Text column */}
        <div className="reveal pt-4">
          <SectionLabel text="About the Experience" />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-ink mb-5">
            Where <em className="italic text-red">History</em> Meets Your Story
          </h2>
          <p className="text-[0.95rem] leading-[1.8] text-ink-soft font-light max-w-[540px] mb-4">
            We are a boutique photography studio specializing in cinematic
            portraits at Himeji Castle — Japan&apos;s finest feudal fortress. Our
            professional photographers know every corner, every light, and every
            perfect angle of this UNESCO World Heritage site.
          </p>
          <p className="text-[0.95rem] leading-[1.8] text-ink-soft font-light max-w-[540px]">
            Whether you visit alone, as a couple, or as a family, we craft an
            experience uniquely yours — from traditional kimono dressing to expert
            photo editing and same-day digital delivery.
          </p>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-4 mt-10">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-5 bg-paper rounded-sm border-l-2 border-red"
              >
                <div className="text-[0.8rem] font-medium tracking-wide text-ink mb-1">
                  {f.title}
                </div>
                <div className="text-[0.78rem] text-ink-muted leading-relaxed font-light">
                  {f.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
