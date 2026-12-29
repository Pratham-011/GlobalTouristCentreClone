"use client";

import { I18nProvider } from "../context";
import { de } from "../translations/de";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="de" t={de}>
      {children}
    </I18nProvider>
  );
}
