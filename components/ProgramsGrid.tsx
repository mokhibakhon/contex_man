'use client';

import { useMemo, useState } from 'react';
import type { ProgramItem } from '@/lib/content';
import { Button } from '@/components/ui/Button';

export function ProgramsGrid({ items }: { items: ProgramItem[] }) {
  const [tag, setTag] = useState('');
  const tags = Array.from(new Set(items.map((item) => item.tag)));

  const filtered = useMemo(() => {
    if (!tag) return items;
    return items.filter((item) => item.tag === tag);
  }, [items, tag]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button className={`badge ${!tag ? 'border-accent text-accent' : ''}`} onClick={() => setTag('')}>
          All programs
        </button>
        {tags.map((option) => (
          <button key={option} className={`badge ${tag === option ? 'border-accent text-accent' : ''}`} onClick={() => setTag(option)}>
            {option}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((item) => (
          <div key={item.id} className="card" id={item.id}>
            <span className="badge">{item.tag}</span>
            <h3 className="mt-4 text-xl font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            <Button href="/contact" variant="secondary" className="mt-4">
              {item.cta}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
