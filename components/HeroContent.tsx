'use client';

import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/components/LanguageProvider';

export function HeroContent() {
  const { t } = useLanguage();
  return (
    <div>
      <p className="section-kicker text-accent">Central Asian AI Institute</p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">{t('hero.headline')}</h1>
      <p className="mt-4 text-base text-slate-200 md:text-lg">{t('hero.subheadline')}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href="/residency/apply">{t('cta.applyResident')}</Button>
        <Button href="/programs" variant="secondary">
          {t('cta.explorePrograms')}
        </Button>
      </div>
      <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-slate-300">
        <span>Research & Policy</span>
        <span>Startup Residency</span>
        <span>Regional Awards</span>
      </div>
    </div>
  );
}
