'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { cn } from '@/lib/utils';

export function TranslatedText({ path, className }: { path: string; className?: string }) {
  const { t } = useLanguage();
  return <span className={cn(className)}>{t(path)}</span>;
}
