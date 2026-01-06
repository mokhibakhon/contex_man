'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', key: 'nav.home' },
  { href: '/about', key: 'nav.about' },
  { href: '/programs', key: 'nav.programs' },
  { href: '/awards', key: 'nav.awards' },
  { href: '/residency', key: 'nav.residency' },
  { href: '/events', key: 'nav.events' },
  { href: '/insights', key: 'nav.insights' },
  { href: '/contact', key: 'nav.contact' }
];

export function Header() {
  const { t, language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-white/80 backdrop-blur">
      <div className="container-base flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-navy">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white">AI</span>
          <span>AICA</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-accent">
              {t(link.key)}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <select
            aria-label="Select language"
            value={language}
            onChange={(event) => setLanguage(event.target.value as typeof language)}
            className="rounded-full border border-border bg-white px-3 py-2 text-xs font-semibold uppercase"
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="uz">UZ</option>
          </select>
          <Button href="/residency/apply">{t('cta.applyResident')}</Button>
        </div>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="text-xl">☰</span>
        </button>
      </div>
      <div
        className={cn(
          'fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cn(
          'fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm translate-x-full bg-white p-6 shadow-soft transition-transform lg:hidden',
          open && 'translate-x-0'
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="text-lg font-semibold text-navy">AICA</span>
          <button className="text-xl" onClick={() => setOpen(false)} aria-label="Close menu">
            ×
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-base font-medium text-ink" onClick={() => setOpen(false)}>
              {t(link.key)}
            </Link>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3">
          <select
            aria-label="Select language"
            value={language}
            onChange={(event) => setLanguage(event.target.value as typeof language)}
            className="rounded-full border border-border bg-white px-3 py-2 text-xs font-semibold uppercase"
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="uz">UZ</option>
          </select>
          <Button href="/residency/apply">{t('cta.applyResident')}</Button>
        </div>
      </aside>
    </header>
  );
}
