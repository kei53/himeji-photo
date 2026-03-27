import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "Essentials Package", href: "#plans" },
    { label: "Signature Package", href: "#plans" },
    { label: "Prestige Package", href: "#plans" },
    { label: "Custom Bookings", href: "#contact" },
  ],
  Information: [
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
    { label: "How It Works", href: "#flow" },
  ],
  "Visit Us": [
    { label: "68 Honmachi, Himeji", href: "#" },
    { label: "Daily 6:30 AM – 6:00 PM", href: "#" },
    { label: "hello@himejiphoto.jp", href: "mailto:hello@himejiphoto.jp" },
    { label: "+81 79 200 XXXX", href: "tel:+81792000000" },
  ],
};

const socialLinks = [
  { label: "Instagram", icon: "📷", href: "https://instagram.com" },
  { label: "Facebook", icon: "f", href: "https://facebook.com" },
  { label: "YouTube", icon: "▶", href: "https://youtube.com" },
  { label: "TripAdvisor", icon: "★", href: "https://tripadvisor.com" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60 pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-8 md:gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-cormorant text-xl font-normal text-white mb-3">
              姫路城 <span className="text-gold">Photo Experience</span>
            </div>
            <p className="text-[0.8rem] leading-relaxed font-light mb-6">
              Professional photography & traditional kimono experience at Himeji
              Castle — Japan&apos;s greatest fortress. Creating timeless memories for
              visitors from around the world since 2019.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-[34px] h-[34px] border border-white/15 rounded-full flex items-center justify-center text-white/50 text-[0.8rem] no-underline hover:border-gold hover:text-gold transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <div className="text-[0.68rem] tracking-[0.18em] uppercase text-white/35 mb-5">
                {heading}
              </div>
              <ul className="flex flex-col gap-2.5 list-none">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[0.82rem] text-white/55 no-underline hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-8 text-[0.75rem] text-white/30">
          <span>© {new Date().getFullYear()} Himeji Castle Photo Experience. All rights reserved.</span>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cancellation Policy"].map(
              (label) => (
                <Link
                  key={label}
                  href="#"
                  className="text-white/30 no-underline hover:text-white/60 transition-colors"
                >
                  {label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
