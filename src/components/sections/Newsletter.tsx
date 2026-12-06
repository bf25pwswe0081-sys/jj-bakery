import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';

/**
 * Editorial Newsletter section ("A LITTLE SWEETNESS IN YOUR INBOX") with validation.
 */
export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!validEmail) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <section
      id="newsletter"
      className="relative py-24 px-6 md:px-14 bg-[var(--color-soft-white)] text-[var(--ink)] border-t border-[rgba(22,17,15,0.08)]"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <p className="text-[12px] tracking-[0.06em] opacity-70">
          Atelier Dispatch
        </p>
        <h2 className="editorial-heading text-[clamp(2.4rem,5vw,4.6rem)]">
          A LITTLE SWEETNESS IN YOUR INBOX
        </h2>
        <p className="text-sm opacity-75 max-w-lg mx-auto leading-relaxed">
          Receive quiet notes on seasonal menus, limited weekend batches, and
          private tasting invitations.
        </p>

        {subscribed ? (
          <p className="inline-block rounded-full bg-[var(--cream)] border border-[rgba(22,17,15,0.12)] px-6 py-3 text-xs uppercase tracking-[0.16em]">
            Thank you — {email} has been added to our dispatch.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="max-w-md mx-auto pt-3 space-y-2"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@domain.com"
                aria-label="Email address for newsletter"
                className="flex-1 rounded-full border border-[rgba(22,17,15,0.22)] bg-transparent px-5 py-3 text-xs focus:outline-none focus:border-[var(--ink)]"
              />
              <Button type="submit">Subscribe</Button>
            </div>
            {error && (
              <p role="alert" className="text-xs text-[#9E3145]">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
