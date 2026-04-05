"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text column */}
          <div className="lg:col-span-3 reveal">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-text)] leading-tight mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
            >
              Hareketin gücüyle
              <br />
              <span className="text-[var(--color-accent)]">yaşamınızı dönüştürün</span>
            </h2>

            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              <p>
                İstanbul&apos;un kalbinde, Kağıthane&apos;nin dinamik enerjisiyle buluşan iD Pilates Stüdyo,
                sağlıklı yaşam yolculuğunuzda yanınızda olmak için kuruldu. Gürsel Mahallesi&apos;ndeki
                stüdyomuz, şehrin koşuşturmacasından uzak, huzurlu bir alan sunuyor.
              </p>
              <p>
                Deneyimli eğitmenlerimiz, her bireyin bedeninin farklı olduğunu bilerek kişiye özel
                programlar hazırlıyor. Reformer pilates, mat pilates ve özel derslerde en yüksek
                kalite standartlarını sağlıyoruz. Amacımız sadece egzersiz yaptırmak değil;
                duruşunuzu düzeltmek, ağrılarınızı azaltmak ve kendinizi en iyi hissetmenizi sağlamak.
              </p>
              <p>
                Küçük grup derslerimizde her öğrenciye bireysel ilgi gösteriyor, doğru teknik ve
                güvenli hareket prensiplerini ön planda tutuyoruz. iD Pilates ailesine katılın ve
                farkı hissedin.
              </p>
            </div>
          </div>

          {/* Decorative column */}
          <div className="lg:col-span-2 reveal reveal-delay-2">
            <div className="relative">
              {/* Rating card */}
              <div className="bg-[var(--color-surface)] rounded-3xl p-10 text-center relative overflow-hidden">
                {/* Background decoration */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
                  style={{ background: "radial-gradient(circle, var(--color-accent), transparent)" }}
                />
                <div className="relative z-10">
                  <p className="font-[family-name:var(--font-playfair)] text-[5rem] font-bold text-[var(--color-text)] leading-none">
                    5.0
                  </p>
                  <div className="flex justify-center gap-1 mt-4 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)] uppercase tracking-wider">
                    Google Değerlendirmesi
                  </p>
                </div>
              </div>

              {/* Floating shapes */}
              <div className="absolute -top-6 -left-6 w-20 h-20 rounded-2xl bg-[var(--color-accent)]/10 rotate-12" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full border-2 border-[var(--color-accent)]/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
