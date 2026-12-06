import React from 'react';
import { useSceneStore } from '@/store/scene';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'pill' | 'outline' | 'ghost';
  isDark?: boolean;
  children: React.ReactNode;
}

/**
 * Editorial rounded pill button with cursor expansion feedback.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'pill',
  isDark = false,
  className = '',
  children,
  ...props
}) => {
  const setCursorVariant = useSceneStore((s) => s.setCursorVariant);

  const base =
    'inline-flex items-center justify-center gap-2 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2';

  const variants = {
    pill: isDark
      ? 'bg-[var(--color-soft-white)] text-[var(--color-ink)] hover:bg-[var(--color-caramel)] px-7 py-3.5'
      : 'bg-[var(--color-ink)] text-[var(--color-soft-white)] hover:bg-[var(--color-espresso)] px-7 py-3.5',
    outline: isDark
      ? 'border border-[rgba(251,248,242,0.3)] text-[var(--color-soft-white)] hover:bg-[var(--color-soft-white)] hover:text-[var(--color-ink)] px-6 py-3'
      : 'border border-[rgba(20,17,16,0.22)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-soft-white)] px-6 py-3',
    ghost: isDark
      ? 'text-[var(--color-soft-white)] hover:opacity-70 px-3 py-2'
      : 'text-[var(--color-ink)] hover:opacity-70 px-3 py-2',
  };

  return (
    <button
      onMouseEnter={() => setCursorVariant('button')}
      onMouseLeave={() => setCursorVariant('default')}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
