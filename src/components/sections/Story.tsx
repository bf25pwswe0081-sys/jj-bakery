import React from 'react';
import { SITE_COPY } from '@/data/cakes';

/**
 * Clean About Us section with real bakery photography.
 */
export const Story: React.FC = () => {
  return (
    <section
      id="about"
      className="w-full bg-[var(--white)] py-16 md:py-24 px-6 md:px-14"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-[16px] overflow-hidden shadow-md bg-[var(--cream-card)] aspect-[4/3]">
            <img
              src={SITE_COPY.about.imageUrl}
              alt={SITE_COPY.about.imageAlt}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--rose)] font-semibold">
            About Us
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--brown-dark)] leading-tight">
            {SITE_COPY.about.heading}
          </h2>
          {SITE_COPY.about.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-sm md:text-base text-[var(--brown-dark)]/80 leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
