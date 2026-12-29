"use client";

import { createContext, useContext, useMemo } from "react";
import type { Locale } from "./translations/index";

interface I18nContextType {
  locale: Locale;
  t: any;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({
  locale,
  t,
  children,
}: {
  locale: Locale;
  t: I18nContextType["t"];
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ locale, t }), [locale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return ctx;
}
