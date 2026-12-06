import React, { useState } from 'react';
import { SITE_COPY } from '@/data/cakes';

/**
 * Custom Orders form (occasion, flavor, size, date, message) with WhatsApp order button.
 */
export const CustomOrders: React.FC = () => {
  const [occasion, setOccasion] = useState('Birthday');
  const [flavor, setFlavor] = useState('Dark Chocolate Ganache');
  const [size, setSize] = useState('Regular (15 cm · 4–6)');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello JJ Bakery! I would like to place a custom order:\n` +
        `• Occasion: ${occasion}\n` +
        `• Flavor: ${flavor}\n` +
        `• Size: ${size}\n` +
        `• Date: ${date || 'Flexible'}\n` +
        `• Message on cake: ${message || 'None'}`
    );
    window.open(
      `https://wa.me/${SITE_COPY.contact.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="new"
      className="w-full bg-[var(--bg-pink)] py-16 md:py-24 px-6 md:px-14"
    >
      <div className="mx-auto max-w-4xl rounded-[16px] bg-[var(--cream-card)] p-8 md:p-12 shadow-sm">
        <div className="space-y-2 mb-8">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--rose)] font-semibold">
            Bespoke Commissions
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--brown-dark)]">
            Custom Orders
          </h2>
          <p className="text-sm text-[var(--brown-dark)]/75">
            Planning a celebration? Share your preferences and send your request
            directly to our pastry team on WhatsApp.
          </p>
        </div>

        <form onSubmit={handleWhatsAppOrder} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="custom-occasion" className="block text-xs font-semibold text-[var(--brown-dark)]">
              Occasion
            </label>
            <select
              id="custom-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full rounded-xl border border-[rgba(42,22,24,0.18)] bg-[var(--white)] px-4 py-3 text-sm text-[var(--brown-dark)]"
            >
              <option>Birthday</option>
              <option>Anniversary</option>
              <option>Wedding</option>
              <option>Dinner Gathering</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="custom-flavor" className="block text-xs font-semibold text-[var(--brown-dark)]">
              Flavor
            </label>
            <select
              id="custom-flavor"
              value={flavor}
              onChange={(e) => setFlavor(e.target.value)}
              className="w-full rounded-xl border border-[rgba(42,22,24,0.18)] bg-[var(--white)] px-4 py-3 text-sm text-[var(--brown-dark)]"
            >
              <option>Dark Chocolate Ganache</option>
              <option>Vanilla Bean Meringue</option>
              <option>Red Velvet Layer</option>
              <option>Coffee Mocha</option>
              <option>Salted Caramel</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="custom-size" className="block text-xs font-semibold text-[var(--brown-dark)]">
              Size
            </label>
            <select
              id="custom-size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full rounded-xl border border-[rgba(42,22,24,0.18)] bg-[var(--white)] px-4 py-3 text-sm text-[var(--brown-dark)]"
            >
              <option>Mini (9 cm · 1–2)</option>
              <option>Regular (15 cm · 4–6)</option>
              <option>Large (20 cm · 8–10)</option>
              <option>Two-Tier Custom</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="custom-date" className="block text-xs font-semibold text-[var(--brown-dark)]">
              Preferred Date
            </label>
            <input
              id="custom-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-[rgba(42,22,24,0.18)] bg-[var(--white)] px-4 py-3 text-sm text-[var(--brown-dark)]"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="custom-message" className="block text-xs font-semibold text-[var(--brown-dark)]">
              Message on Cake / Notes
            </label>
            <textarea
              id="custom-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Optional inscription or dietary notes..."
              className="w-full rounded-xl border border-[rgba(42,22,24,0.18)] bg-[var(--white)] px-4 py-3 text-sm text-[var(--brown-dark)]"
            />
          </div>

          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              className="rounded-full bg-[var(--rose)] hover:bg-[var(--rose-hover)] text-[var(--brown-dark)] font-semibold text-sm px-8 py-3.5 transition-colors duration-200"
            >
              Order by WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
