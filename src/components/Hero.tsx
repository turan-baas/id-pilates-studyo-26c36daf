"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2D2D2D 40%, #3a3532 100%)" }}
    >
      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large accent circle */}
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10 animate-float-slow"
          style={{ background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)" }}
        />
        {/* Small floating circle */}
        <div
          className="absolute top-1/4 left-[10%] w-24 h-24 rounded-full border border-[var(--color-accent)] opacity-20 animate-float"
        />
        {/* Diagonal line */}
        <div
          className="absolute top-0 right-[30%] w-[1px] h-[120%] bg-gradient-to-b from-transparent via-[var(--color-accent)]/20 to-transparent rotate-[15deg]"
        />
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Bottom accent shape */}
        <div
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-8 animate-float-slow"
          style={{
            background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
            animationDelay: "3s",
            opacity: 0.08,
          }}
        />
        {/* Rotating square */}
        <div
          className="absolute top-[60%] right-[15%] w-40 h-40 border border-white/5 rotate-45 animate-float"
          style={{ animationDelay: "2s" }}
        />
        {/* Accent ring */}
        <div
          className="absolute top-[15%] right-[20%] w-64 h-64 rounded-full border-2 border-[var(--color-accent)]/10 animate-float-slow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Small label */}
        <p
          className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Kağıthane, İstanbul
        </p>

        {/* Main heading */}
        <h1
          className="font-[family-name:var(--font-playfair)] text-white font-bold leading-[0.95] animate-fade-in-up"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
            animationDelay: "0.4s",
          }}
        >
          iD Pilates
          <br />
          <span className="text-[var(--color-accent)]">Stüdyo</span>
        </h1>

        {/* Decorative line */}
        <div className="flex justify-center mt-8 mb-8">
          <div
            className="h-[1px] bg-[var(--color-accent)] animate-expand-line"
            style={{ width: 0 }}
          />
        </div>

        {/* Tagline */}
        <p
          className="text-white/60 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          Bedeninizi ve zihninizi dönüştüren profesyonel pilates deneyimi
        </p>

        {/* CTA */}
        <div
          className="mt-12 animate-fade-in-up"
          style={{ animationDelay: "1s" }}
        >
          <a
            href="#contact"
            className="inline-block bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-4 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
          >
            Ücretsiz Deneme Dersi
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
