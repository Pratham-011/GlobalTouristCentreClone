"use client";

import { I18nProvider } from "../context";
import { fr } from "../translations/fr";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="fr" t={fr}>
      {children}
    </I18nProvider>
  );
}
