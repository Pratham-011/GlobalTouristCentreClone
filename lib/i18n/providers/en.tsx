"use client";

import { I18nProvider } from "../context";
import { en } from "../translations/en";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="en" t={en}>
      {children}
    </I18nProvider>
  );
}
