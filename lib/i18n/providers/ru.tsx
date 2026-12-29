"use client";

import { I18nProvider } from "../context";
import { ru } from "../translations/ru";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="ru" t={ru}>
      {children}
    </I18nProvider>
  );
}
