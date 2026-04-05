"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "iD Pilates'e başladığımdan beri kronik bel ağrılarım neredeyse tamamen geçti. Eğitmenler son derece ilgili ve profesyonel. Her dersten sonra kendimi yenilenmiş hissediyorum.",
    name: "Ayşe Kılıç",
    label: "Google Yorumu",
  },
  {
    text: "Reformer pilates derslerini çok seviyorum. Stüdyo tertemiz ve modern. Küçük gruplarla çalışıldığı için eğitmen herkesle birebir ilgilenebiliyor. Kesinlikle tavsiye ederim.",
    name: "Elif Demir",
    label: "Google Yorumu",
  },
  {
    text: "Hamilelik dönemimde özel dersler aldım ve hem kendimi hem bebeğimi güvende hissettim. Doğum sonrası toparlanma sürecimde de yanımdalardı. Harika bir ekip!",
    name: "Selin Yıldız",
    label: "Google Yorumu",
  },
];

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="reviews" className="py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating display */}
        <div className="text-center mb-20 reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Yorumlar
          </p>
          <p className="font-[family-name:var(--font-playfair)] text-[6rem] font-bold text-[var(--color-text)] leading-none">
            5
          </p>
          <div className="flex justify-center gap-1.5 mt-4 mb-3">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-6 h-6 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-[var(--color-text-muted)] text-sm">
            Müşterilerimizden mükemmel puanlar
          </p>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 lg:p-10 relative`}
            >
              {/* Decorative quote */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-[var(--color-accent)] opacity-20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              <p className="text-[var(--color-text-muted)] italic leading-relaxed mb-8">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface)] flex items-center justify-center text-sm font-semibold text-[var(--color-accent)]">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">
                    {review.name}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <svg key={j} className="w-3 h-3 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {review.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
