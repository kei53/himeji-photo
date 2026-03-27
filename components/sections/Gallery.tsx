import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1590400080658-f2e06b1ac5e5?w=800&q=80&auto=format",
    alt: "Himeji Castle portrait session",
    className: "md:[grid-column:1/5] md:[grid-row:1/3] col-span-2 md:col-auto aspect-[3/4] md:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80&auto=format",
    alt: "Kimono portrait",
    className: "md:[grid-column:5/8] md:[grid-row:1/2] aspect-square md:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80&auto=format",
    alt: "Castle gardens",
    className: "md:[grid-column:8/13] md:[grid-row:1/2] aspect-square md:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=700&q=80&auto=format",
    alt: "Himeji Castle",
    className: "md:[grid-column:5/9] md:[grid-row:2/3] aspect-square md:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1440778303588-435521a205bc?w=700&q=80&auto=format",
    alt: "Cherry blossoms",
    className: "md:[grid-column:9/13] md:[grid-row:2/3] col-span-2 md:col-auto aspect-video md:aspect-auto",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-ink">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal mb-12">
          <SectionLabel
            text="Portfolio"
            color="text-gold"
            lineColor="bg-gold"
          />
          <h2 className="font-cormorant font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.2] text-white mb-4">
            A Glimpse of the{" "}
            <em className="italic text-gold">Magic</em>
          </h2>
          <p className="text-[0.95rem] leading-[1.8] text-white/60 font-light max-w-[540px]">
            Real photos from real sessions. Every image is unique — because every
            guest is unique.
          </p>
        </div>

        {/* Grid */}
        <div className="reveal grid grid-cols-2 md:grid-cols-12 md:grid-rows-[200px_200px] gap-3">
          {galleryImages.map((img) => (
            <div
              key={img.alt}
              className={`gallery-item relative overflow-hidden rounded-sm cursor-pointer ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal text-center mt-10">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 border border-white/30 text-white/80 text-[0.75rem] tracking-[0.14em] uppercase rounded-sm hover:border-white hover:text-white hover:bg-white/5 transition-all no-underline"
          >
            View Full Portfolio on Instagram ↗
          </a>
        </div>
      </div>
    </section>
  );
}
