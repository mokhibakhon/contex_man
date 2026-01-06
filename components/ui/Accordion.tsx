'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

type Item = {
  title: string;
  content: string;
};

export function Accordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = index === openIndex;
        return (
          <div key={item.title} className="rounded-xl border border-border bg-white">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-ink"
              aria-expanded={open}
            >
              {item.title}
              <span className={cn('text-lg transition', open && 'rotate-45')}>+</span>
            </button>
            {open && <div className="px-5 pb-4 text-sm text-slate-600">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
