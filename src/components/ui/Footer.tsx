import React, { useState } from 'react';
import { SITE_COPY } from '@/data/cakes';

/**
 * Contact & Footer with address, opening hours, phone, social links,
 * newsletter field, and the JJ brush-script logo.
 */
export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[var(--brown-dark)] text-[var(--white)] pt-16 pb-10 px-6 md:px-14"
    >
      <div className="mx-auto max-w-[1440px] space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Logo & Intro */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-script text-4xl text-[var(--white)] block">
              JJ
            </span>
            <p className="text-xs text-white/75 leading-relaxed max-w-xs">
              Artisan cakes, brown-butter cookies, and specialty coffee made
              fresh daily for every occasion.
            </p>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-2 text-xs leading-relaxed">
            <p className="uppercase tracking-[0.16em] text-[var(--bg-pink)] font-semibold mb-3">
              Visit &amp; Contact
            </p>
            <p>{SITE_COPY.contact.address}</p>
            <p className="text-white/75">{SITE_COPY.contact.hours}</p>
            <p className="pt-1">{SITE_COPY.contact.phone}</p>
            <p>
              <a
                href={`mailto:${SITE_COPY.contact.email}`}
                className="hover:text-[var(--bg-pink)] transition-colors"
              >
                {SITE_COPY.contact.email}
              </a>
            </p>
          </div>

          {/* Social Links */}
          <div className="md:col-span-2 space-y-2 text-xs">
            <p className="uppercase tracking-[0.16em] text-[var(--bg-pink)] font-semibold mb-3">
              Follow
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href={SITE_COPY.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--bg-pink)] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE_COPY.contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--bg-pink)] transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3 space-y-3">
            <p className="uppercase tracking-[0.16em] text-[var(--bg-pink)] font-semibold text-xs">
              Newsletter
            </p>
            {subscribed ? (
              <p className="text-xs text-[var(--bg-pink)]">
                Thank you for subscribing.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Email address"
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/20 px-4 py-2.5 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[var(--rose)]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--rose)] hover:bg-[var(--rose-hover)] text-[var(--brown-dark)] font-semibold text-xs px-5 py-2.5 transition-colors duration-200"
                  >
                    Join
                  </button>
                </div>
                {error && <p className="text-xs text-[var(--bg-pink)]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <span>© {new Date().getFullYear()} JJ Bakery. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#hero" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#hero" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
