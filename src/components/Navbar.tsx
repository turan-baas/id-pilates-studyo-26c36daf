"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımızda", href: "#about" },
  { label: "Hizmetler", href: "#services" },
  { label: "Yorumlar", href: "#reviews" },
  { label: "İletişim", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#hero"
          className="font-[family-name:var(--font-playfair)] text-xl tracking-tight z-50 relative"
        >
          <span className={`transition-colors duration-500 ${scrolled || menuOpen ? "text-[var(--color-text)]" : "text-white"}`}>
            iD{" "}
          </span>
          <span className="text-[var(--color-accent)]">Pilates</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[var(--color-text)] hover:text-[var(--color-accent)]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium rounded-full px-7 py-2.5 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
          >
            Randevu Al
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden z-50 relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          aria-label="Menü"
        >
          <span
            className={`block h-[1.5px] w-6 transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[4.5px] bg-white"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 transition-all duration-300 ${
              menuOpen
                ? "opacity-0"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[4.5px] bg-white"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)] transition-all duration-500 lg:hidden flex flex-col items-center justify-center ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-white text-2xl font-[family-name:var(--font-playfair)] py-4 transition-all duration-500"
            style={{
              transitionDelay: menuOpen ? `${i * 80}ms` : "0ms",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-8 bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-3.5 transition-all duration-500"
          style={{
            transitionDelay: menuOpen ? `${navLinks.length * 80}ms` : "0ms",
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
          }}
        >
          Randevu Al
        </a>
      </div>
    </header>
  );
}
