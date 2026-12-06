import React from 'react';
import { TESTIMONIALS } from '@/data/cakes';

/**
 * Clean Testimonials section with three short quotes and first names only.
 */
export const Reviews: React.FC = () => {
  return (
    <section className="w-full bg-[var(--cream-card)] py-16 md:py-20 px-6 md:px-14">
      <div className="mx-auto max-w-[1440px] space-y-10">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--rose)] font-semibold mb-2">
            Guest Notes
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--brown-dark)]">
            What Our Guests Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-[16px] bg-[var(--white)] p-7 shadow-sm flex flex-col justify-between gap-6"
            >
              <p className="text-sm text-[var(--brown-dark)]/85 leading-relaxed">
                “{item.quote}”
              </p>
              <footer className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brown-blob)]">
                — {item.firstName}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
