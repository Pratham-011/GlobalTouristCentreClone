"use client";

import dynamic from "next/dynamic";

/* One bundle per language, so a page downloads only its own text. */
const PROVIDERS = {
  fr: dynamic(() => import("./fr")),
  it: dynamic(() => import("./it")),
  de: dynamic(() => import("./de")),
  ru: dynamic(() => import("./ru")),
};

export function TranslatedProvider({
  locale,
  children,
}: {
  locale: keyof typeof PROVIDERS;
  children: React.ReactNode;
}) {
  const Provider = PROVIDERS[locale];
  return <Provider>{children}</Provider>;
}
