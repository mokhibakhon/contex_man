'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { InsightItem } from '@/lib/content';

export function InsightsList({ items }: { items: InsightItem[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return items.filter((item) => item.title.toLowerCase().includes(lower) || item.tags.join(' ').toLowerCase().includes(lower));
  }, [items, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-600">{filtered.length} insights</p>
        <input
          type="search"
          placeholder="Search by keyword or tag"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="max-w-sm"
          aria-label="Search insights"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.slug} className="card">
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="mt-4 text-xl font-semibold text-ink">
              <Link href={`/insights/${item.slug}`} className="hover:text-accent">
                {item.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>{item.date}</span>
              <span>{item.readingTime}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
