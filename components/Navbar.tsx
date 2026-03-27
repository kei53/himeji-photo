"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "About" },
    { href: "#plans", label: "Plans" },
    { href: "#gallery", label: "Gallery" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 transition-all duration-300
        bg-cream/90 backdrop-blur-md border-b border-border
        ${scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.06)]" : ""}`}
    >
      {/* Logo */}
      <Link
        href="#hero"
        className="font-cormorant text-lg font-medium tracking-wide text-ink no-underline"
      >
        姫路城 <span className="text-red">|</span> Photo Experience
      </Link>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-[0.78rem] tracking-[0.12em] uppercase text-ink-soft hover:text-red transition-colors no-underline"
            >
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="#contact"
            className="bg-red text-white text-[0.75rem] tracking-[0.14em] uppercase px-5 py-2 rounded-sm hover:bg-red-deep transition-colors no-underline"
          >
            Book Now
          </Link>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-[5px] cursor-pointer p-1 bg-transparent border-none"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        <span className={`block w-[22px] h-[1.5px] bg-ink transition-all ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
        <span className={`block w-[22px] h-[1.5px] bg-ink transition-all ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-[22px] h-[1.5px] bg-ink transition-all ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-cream border-b border-border px-8 py-5 flex flex-col gap-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-[0.82rem] tracking-[0.12em] uppercase text-ink-soft hover:text-red transition-colors no-underline"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-red text-white text-[0.78rem] tracking-[0.14em] uppercase px-5 py-2.5 rounded-sm text-center hover:bg-red-deep transition-colors no-underline mt-1"
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
