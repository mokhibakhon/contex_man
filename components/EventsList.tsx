'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { EventItem } from '@/lib/content';

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export function EventsList({ items }: { items: EventItem[] }) {
  const [type, setType] = useState('');
  const [city, setCity] = useState('');
  const [month, setMonth] = useState('');

  const cities = Array.from(new Set(items.map((item) => item.city)));
  const types = Array.from(new Set(items.map((item) => item.type)));

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const eventMonth = months[new Date(item.date).getMonth()];
      return (!type || item.type === type) && (!city || item.city === city) && (!month || eventMonth === month);
    });
  }, [items, type, city, month]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by type">
          <option value="">All types</option>
          {types.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select value={city} onChange={(event) => setCity(event.target.value)} aria-label="Filter by city">
          <option value="">All cities</option>
          {cities.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select value={month} onChange={(event) => setMonth(event.target.value)} aria-label="Filter by month">
          <option value="">Any month</option>
          {months.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.slug} className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{item.city}</span>
              <span>{new Date(item.date).toLocaleDateString()}</span>
            </div>
            <h3 className="mt-3 text-xl font-semibold text-ink">
              <Link href={`/events/${item.slug}`} className="hover:text-accent">
                {item.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
            <span className="mt-4 inline-flex rounded-full bg-surface px-3 py-1 text-xs font-medium text-slate-600">
              {item.type}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
