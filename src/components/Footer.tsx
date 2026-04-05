export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl mb-4">
              iD <span className="text-[var(--color-accent)]">Pilates</span>
            </p>
            <p className="text-white/50 leading-relaxed text-sm">
              İstanbul Kağıthane&apos;de profesyonel pilates deneyimi.
              Bedeninizi ve zihninizi dönüştürün.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              Hızlı Bağlantılar
            </p>
            <nav className="space-y-3">
              {[
                { label: "Ana Sayfa", href: "#hero" },
                { label: "Hakkımızda", href: "#about" },
                { label: "Hizmetler", href: "#services" },
                { label: "Yorumlar", href: "#reviews" },
                { label: "İletişim", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-white/60 hover:text-[var(--color-accent)] transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              İletişim Bilgileri
            </p>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+905319807689"
                className="block text-white/60 hover:text-[var(--color-accent)] transition-colors"
              >
                +90 531 980 76 89
              </a>
              <p className="text-white/60">
                Gürsel, Erzincan Sk no:22/B
                <br />
                34400 Kağıthane/İstanbul
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            &copy; 2026 iD Pilates Stüdyo. Tüm hakları saklıdır.
          </p>
          <p className="text-white/20 text-xs">
            Kağıthane, İstanbul
          </p>
        </div>
      </div>
    </footer>
  );
}
