import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

const whyFeatures = [
  {
    icon: "🏯",
    title: "Castle Access Expertise",
    desc: "We know exactly where and when to shoot for the best light and the fewest crowds — knowledge built over years of working on these grounds.",
  },
  {
    icon: "🌍",
    title: "Multilingual Support",
    desc: "Our team speaks English, Mandarin, and Japanese fluently. Every guest feels comfortable and understood throughout the session.",
  },
  {
    icon: "⚡",
    title: "Same-Day Delivery",
    desc: "Your edited photos are ready to share before you even leave the city. Perfect for short-trip travelers who can't wait.",
  },
  {
    icon: "💯",
    title: "Satisfaction Guarantee",
    desc: "If you're not completely happy with your photos, we offer a complimentary reshoot — no questions asked.",
  },
];

const collageImages = [
  {
    src: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=900&q=80&auto=format",
    alt: "Himeji Castle view",
    className: "col-span-2 aspect-video",
  },
  {
    src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80&auto=format",
    alt: "Kimono portrait",
    className: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1440778303588-435521a205bc?w=400&q=80&auto=format",
    alt: "Cherry blossoms Japan",
    className: "aspect-square",
  },
];

export default function Why() {
  return (
    <section id="why" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Features */}
        <div className="reveal">
          <SectionLabel text="Why Choose Us" />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-ink mb-8">
            More Than a <em className="italic text-red">Photo Shoot</em>
          </h2>
          <div className="flex flex-col gap-8">
            {whyFeatures.map((f) => (
              <div key={f.title} className="flex gap-5 items-start">
                <div className="w-11 h-11 bg-red-pale rounded-sm flex items-center justify-center text-lg flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <div className="font-cormorant text-lg font-medium text-ink mb-1">
                    {f.title}
                  </div>
                  <div className="text-[0.82rem] text-ink-soft leading-relaxed font-light">
                    {f.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image collage */}
        <div className="reveal hidden md:grid grid-cols-2 gap-3">
          {collageImages.map((img) => (
            <div
              key={img.alt}
              className={`relative overflow-hidden rounded-sm ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 0vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
