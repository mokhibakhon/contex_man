'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '@/content/i18n/en.json';
import ru from '@/content/i18n/ru.json';
import uz from '@/content/i18n/uz.json';

type Language = 'en' | 'ru' | 'uz';

type TranslationTree = typeof en;

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string) => string;
};

const translations: Record<Language, TranslationTree> = {
  en,
  ru,
  uz
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getTranslationValue(tree: TranslationTree, path: string) {
  return path.split('.').reduce<any>((acc, key) => acc?.[key], tree) ?? path;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const stored = window.localStorage.getItem('aica-language') as Language | null;
    if (stored && translations[stored]) {
      setLanguage(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    window.localStorage.setItem('aica-language', lang);
    document.documentElement.lang = lang;
  };

  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage: handleSetLanguage,
      t: (path) => getTranslationValue(translations[language], path)
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
