import React from 'react';
import { motion } from 'framer-motion';
import { CRAFT_STEPS } from '@/data/cakes';

/**
 * 4-Step Scroll-Triggered Craft Process section.
 */
export const Craft: React.FC = () => {
  return (
    <section
      id="craft"
      className="relative py-24 md:py-36 px-6 md:px-14 bg-[var(--color-espresso)] text-[var(--color-soft-white)]"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[rgba(251,248,242,0.14)]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-caramel)] mb-3">
              Our Craft · Four Rituals
            </p>
            <h2 className="editorial-heading text-[clamp(2.5rem,5.5vw,5.5rem)]">
              MADE WITH CARE, FINISHED WITH ART
            </h2>
          </div>
          <p className="text-sm opacity-75 max-w-md leading-relaxed">
            Fresh ingredients, handmade desserts, single-origin chocolate, and
            carefully whipped cream—prepared daily with attention to every
            detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {CRAFT_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group rounded-3xl border border-[rgba(251,248,242,0.14)] p-7 flex flex-col justify-between min-h-[320px] bg-[rgba(43,24,16,0.45)] hover:bg-[rgba(43,24,16,0.85)] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-4xl text-[var(--color-caramel)]">
                    {item.step}
                  </span>
                  <span
                    className="w-8 h-8 rounded-full border border-[rgba(251,248,242,0.2)] transition-transform duration-500 group-hover:scale-125"
                    style={{ backgroundColor: item.accent }}
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-caramel)]/80 mb-2">
                  {item.subtitle}
                </p>
                <h3 className="font-serif text-2xl uppercase leading-tight mb-3">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs leading-relaxed opacity-75">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
