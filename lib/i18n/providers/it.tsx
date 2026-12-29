"use client";

import { I18nProvider } from "../context";
import { it } from "../translations/it";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="it" t={it}>
      {children}
    </I18nProvider>
  );
}
