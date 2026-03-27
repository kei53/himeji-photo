import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-svh grid md:grid-cols-2 pt-[70px] relative overflow-hidden"
    >
      {/* Left */}
      <div className="flex flex-col justify-center px-8 md:px-16 py-20 relative z-10 order-2 md:order-1">
        {/* Eyebrow */}
        <div className="hero-animate-1 flex items-center gap-3 mb-8">
          <div className="w-8 h-px bg-red" />
          <span className="text-[0.7rem] tracking-[0.22em] uppercase text-red font-medium">
            Himeji, Japan · Est. 2019
          </span>
        </div>

        {/* Title */}
        <h1 className="hero-animate-2 font-cormorant font-light text-[clamp(2.8rem,4.5vw,4.2rem)] leading-[1.12] text-ink mb-6">
          Capture Your
          <br />
          <em className="italic text-red">Timeless</em>
          <br />
          Himeji Moment
        </h1>

        {/* Subtitle */}
        <p className="hero-animate-3 text-[0.95rem] leading-[1.75] text-ink-soft font-light max-w-md mb-10">
          Professional photography at Japan&apos;s most iconic castle. We dress you
          in traditional kimono and create memories that last a lifetime — all in
          one seamless experience.
        </p>

        {/* CTAs */}
        <div className="hero-animate-4 flex flex-wrap items-center gap-4">
          <Link
            href="#plans"
            className="bg-ink text-white px-8 py-3.5 text-[0.78rem] tracking-[0.14em] uppercase rounded-sm hover:bg-red transition-all hover:-translate-y-px no-underline"
          >
            View Packages
          </Link>
          <Link
            href="#gallery"
            className="text-ink-soft text-[0.78rem] tracking-[0.1em] uppercase flex items-center gap-2 hover:text-red transition-colors no-underline after:content-['↓']"
          >
            See Gallery
          </Link>
        </div>

        {/* Stats */}
        <div className="hero-animate-5 flex gap-10 mt-14 pt-8 border-t border-border">
          {[
            { num: "1,200+", label: "Happy Guests" },
            { num: "4.9★", label: "Avg. Rating" },
            { num: "6 yrs", label: "Experience" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-cormorant text-[2rem] font-medium text-ink leading-none">
                {s.num}
              </div>
              <div className="text-[0.7rem] tracking-[0.1em] uppercase text-ink-muted mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — image */}
      <div className="hero-right-anim relative overflow-hidden order-1 md:order-2 h-[55vw] md:h-auto min-h-[260px]">
        <Image
          src="/images/hero-sakura.jpg"
          alt="Himeji Castle with cherry blossoms"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-transparent to-transparent md:block hidden" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-cream md:hidden" />

        {/* Vertical text */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-[0.65rem] tracking-[0.25em] uppercase text-white/70 whitespace-nowrap z-10">
          Himeji-jō · 姫路城 · UNESCO World Heritage
        </div>

        {/* Floating badge */}
        <div className="absolute bottom-8 left-auto md:-left-6 right-4 md:right-auto bg-white rounded-md p-5 shadow-[0_8px_40px_rgba(0,0,0,0.12)] z-10 hero-animate-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-red-pale rounded-full flex items-center justify-center text-base">
              🌸
            </div>
            <div>
              <div className="font-cormorant text-lg font-semibold text-ink leading-none">
                Best Season
              </div>
              <div className="text-[0.75rem] text-ink-soft font-light mt-0.5">
                Cherry blossom · Spring sessions open
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
