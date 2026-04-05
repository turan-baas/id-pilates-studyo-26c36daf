"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 bg-[var(--color-surface)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: Contact info + form */}
          <div className="reveal">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              İletişim
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-text)] leading-tight mb-10"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
            >
              Sizinle tanışmak
              <br />
              <span className="text-[var(--color-accent)]">için sabırsızlanıyoruz</span>
            </h2>

            {/* Contact details */}
            <div className="space-y-5 mb-12">
              {/* Phone */}
              <a
                href="tel:+905319807689"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Telefon</p>
                  <p className="font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                    +90 531 980 76 89
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Adres</p>
                  <p className="font-medium text-[var(--color-text)]">
                    Gürsel, Erzincan Sk no:22/B, 34400 Kağıthane/İstanbul
                  </p>
                </div>
              </div>

              {/* Google Maps button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=iD+Pilates+Stüdyo+Kağıthane+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] font-medium text-sm transition-colors mt-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    className="w-full bg-white border border-neutral-200 rounded-xl px-5 py-3.5 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)] transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="E-posta Adresiniz"
                    className="w-full bg-white border border-neutral-200 rounded-xl px-5 py-3.5 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)] transition-all"
                  />
                </div>
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız..."
                  className="w-full bg-white border border-neutral-200 rounded-xl px-5 py-3.5 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)] transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right: Map placeholder */}
          <div className="reveal reveal-delay-2">
            <div className="relative bg-[var(--color-primary)] rounded-2xl overflow-hidden h-full min-h-[500px] border-2 border-[var(--color-accent)]/20">
              {/* Map pattern background */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: "linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Center pin */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* Pulse ring */}
                <div className="relative">
                  <div className="absolute inset-0 w-20 h-20 -m-4 rounded-full bg-[var(--color-accent)]/20 animate-ping" style={{ animationDuration: "2s" }} />
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/30 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-[var(--color-accent)]" />
                  </div>
                </div>
                <p className="text-white/60 text-sm mt-6 font-medium">Kağıthane, İstanbul</p>
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--color-primary)] to-transparent p-8">
                <p className="font-[family-name:var(--font-playfair)] text-white text-lg">
                  iD Pilates Stüdyo
                </p>
                <p className="text-white/50 text-sm mt-1">
                  Gürsel, Erzincan Sk no:22/B
                  <br />
                  34400 Kağıthane/İstanbul
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
